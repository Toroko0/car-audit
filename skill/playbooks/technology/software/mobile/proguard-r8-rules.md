---
id: technology/software/mobile/proguard-r8-rules
pillar: technology
subdomain: software
tags:
  - proguard
  - r8
  - android
  - shrinking
  - obfuscation
file_types:
  - "*.pro"
  - "proguard-rules.*"
---

# Domain Playbook: ProGuard & R8 Rules

*Covers: Android R8/ProGuard keep rules, `-dontwarn` suppressions, reflection/JNI/serialization entrypoints, and strict full-mode compatibility.*

## Map

- **Keep & Shrink Surface**: `-keep`, `-keepclassmembers`, `-keepattributes`, and `-dontwarn` directives across `proguard-rules.pro` and library `consumer-rules.pro`.
- **Reflection & Bridge Entrypoints**: JSON DTOs (Gson/Moshi/Jackson), Room/Retrofit interfaces, JNI native callbacks, and embedded script bridges (Python/JS).
- **R8 Full-Mode Semantics**: `android.r8.strictFullModeForKeepRules=true`, default constructor stripping, and generic signature/annotation retention.

## Simulate

- **Release R8 full-mode shrink**: Build release APK/AAB with `android.r8.strictFullModeForKeepRules=true` and `isMinifyEnabled = true`; inspect `mapping.txt` and `usage.txt` for stripped entrypoints.
- **Cold-start & serialization trace**: Exercise reflection-heavy paths (JSON parsing, DB migrations, native/scripting bridges) on a minified release build.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Broad `-dontwarn <pkg>.**`** | Suppressing third-party R8 warnings globally | Masks real missing-class `NoClassDefFoundError` at runtime |
| **Missing reflection/JNI keep** | Class/method only called via reflection or JNI | `ClassNotFoundException` or `NoSuchMethodError` in release |
| **`strictFullModeForKeepRules=false`** | Legacy non-full-mode assumptions in `gradle.properties` | Fails or breaks when AGP enforces R8 full mode |
| **Top-level `@Keep` only on DTOs** | Nested/inner DTO classes lack `@Keep` | Silent null fields during release Gson/Moshi deserialization |
| **Leaking app rules into `consumer-rules.pro`** | Library module ships broad `-keep`/`-dontwarn` | Pollutes downstream app shrinker and hides real warnings |

## Edge Cases

- Debug-only test classes or annotation processors leaking into release keep rules.
- Embedded runtime bridges (e.g., Python/JS/JNI) where method signatures are looked up by string name.
- Generic type erasure stripping `Signature` / `InnerClasses` / `EnclosingMethod` attributes needed by Gson/Retrofit.

## Personas

- **Release Engineer**: Enables `isMinifyEnabled = true` and silences all R8 warnings with `-dontwarn` to unblock CI.
- **QA Tester**: Only tests `debug` builds; `release` crashes on first JSON/DB call.
- **Library Maintainer**: Bundles overly broad `consumer-rules.pro` that disables shrinking for downstream consumers.
- **JNI / Bridge Integrator**: Adds native or Python/JS callbacks without corresponding `-keepclassmembers` rules.

## Line-Level & Implementation Checks

- Flag any wildcard `-dontwarn **.**` or `-dontwarn <root_pkg>.**`.
- Verify `-keepattributes` preserves `Signature`, `InnerClasses`, `EnclosingMethod` if generic JSON/reflection is used.
- Confirm `consumer-rules.pro` vs `proguard-rules.pro` separation for library modules.
- Verify nested DTOs or reflection-loaded classes either use codegen (`kotlinx.serialization`/Moshi CodeGen) or explicit `-keep`/`@Keep`.

## Verification Commands

- `./gradlew assembleRelease --dry-run` — validates release R8 task wiring and ProGuard rule file resolution.
- `rg -n "\-dontwarn\s+\*\*" app/proguard-rules.pro 2>/dev/null || true` — flags overly broad `-dontwarn` wildcards.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **R8 full-mode default constructor stripping**: Even when a class is kept via `-keep class Foo`, R8 full mode strips its no-arg constructor unless `void <init>();` is specified; include `<init>()` for reflection-instantiated classes.
- **AGP shrinkResources Stripping Resources.getIdentifier() Targets**: Declare dynamically looked-up resources (via `Resources.getIdentifier()`) in `res/raw/keep.xml` using `tools:keep` when `isShrinkResources = true` is enabled in release builds.
- **AGP 8.0+ Disabling BuildConfig Generation by Default**: Explicitly enable `buildFeatures { buildConfig = true }` in `build.gradle` / `build.gradle.kts` for modules that reference `BuildConfig.DEBUG` or custom `buildConfigField` values on AGP 8.0+.
- **AGP 8.0+ android.nonFinalResIds=true Breaking Java switch on R.id**: Replace Java `switch` statements on `R.id.*` (or other `R.*` constants) with `if/else` chains when targeting AGP 8.0+, where `android.nonFinalResIds=true` is enabled by default.
- **APK Signature Scheme v2/v3 Disablement Tampering**: Setting `v2SigningEnabled = false` or `v3SigningEnabled = false` falls back to v1 JAR signing, exposing APKs to Janus DEX-injection and zip-metadata tampering -> Keep v2/v3/v4 signing enabled.
- **Kotlin Coroutines Flow Collection State Machine Stripping**: Using StateFlow without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Debug keystore accidental release leak**: Falling back to `~/.android/debug.keystore` in release `signingConfig` lets anyone re-sign and overwrite the app; inject release signing via CI secrets and assert the release SHA-256 differs from the debug keystore.
- **Gson `TypeToken` generic signature erasure**: R8 strips generic `Signature` attributes by default, causing `TypeToken<List<MyModel>>` to deserialize as `LinkedTreeMap` and throw `ClassCastException` in release builds; add `-keepattributes Signature` in `proguard-rules.pro`.
- **PathClassLoader Native Libs Extraction False**: Setting `extractNativeLibs="false"` in the manifest fails if native `.so` libraries are not page-aligned (4KB) in the APK, causing `UnsatisfiedLinkError` -> Ensure zipalign is configured correctly with `-p` flag to page-align shared libraries.
- **R8 Library Keep Rules via consumerProguardFiles vs proguardFiles**: Placing R8 keep rules in `proguardFiles` inside an Android library module (`com.android.library`) does not propagate them to consuming app release builds, causing R8 in the host app to strip reflection/serialization classes from the AAR -> Declare library keep rules using `consumerProguardFiles` in `defaultConfig` so AGP packages them into the AAR and applies them during the consuming app's R8 shrink step.
- **R8 Full Mode Kotlin Enum Entries Reflection Name Erasure Crash**: Kotlin Enum.entries reflection minified under R8 full mode strips enum constant names during optimization, throwing NoSuchFieldError or IllegalArgumentException at runtime. Preserve enum names with -keepclassmembers enum * { public static **[] values(); public static ** valueOf(java.lang.String); }.
- **R8 Enum `@SerializedName` Deserialization Crash**: Using `@SerializedName` or `@Json` on Kotlin `enum class` constants without R8 keep rules strips `values()`/`valueOf()` or enum fields in release builds, causing `NullPointerException` or `JsonSyntaxException` in Retrofit/Gson -> Add `-keepclassmembers enum * { *; }` (or `@Keep` on serialized enums) in `proguard-rules.pro`.
- **[R8 Full Mode Stripping Reflected Default Constructors (NoSuchMethodException)]**: With `android.enableR8.fullMode=true` (default in AGP 8.0+), keeping a class via `-keep class Foo` no longer implicitly preserves its no-arg constructor `<init>()`, causing `NoSuchMethodException` at runtime when WorkManager `InputMerger`, serialization, or DI instantiates it via reflection -> Explicitly include `{ <init>(); }` in `-keep` rules for reflected classes or annotate the class/constructor with `@Keep`.
- **[R8 Full Mode Sealed Interface Subclass Stripping]**: Enabling R8 full mode when using polymorphic serialization or dynamic reflection over Kotlin sealed interfaces -> Retain permitted subclass metadata by adding explicit R8 keep rules (-keepattributes PermittedSubclasses, InnerClasses, Signature) or applying @Keep annotations to polymorphic sealed class hierarchies.
- Add `-keepattributes Signature,InnerClasses,EnclosingMethod` in ProGuard/R8 rules when reflection or JSON serializers (such as Gson or Moshi) inspect generic types on `@Keep`-annotated classes.
- **[R8 Obfuscation]**: Enabling minifyEnabled true without @Keep on data classes -> Serialization libraries crash at runtime trying to parse JSON into stripped fields; use @Keep or explicit ProGuard rules for network models.
- **[WebView `@JavascriptInterface` ProGuard erasure]**: - **WebView `@JavascriptInterface` ProGuard erasure**: R8 strips or obfuscates `@JavascriptInterface` methods in release builds if not referenced by Kotlin/Java callers, breaking JS bridges; add `-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }` to `proguard-rules.pro`.
- R8 strips data class fields accessed only via reflection by JSON serializers, causing silent empty API responses. Fix: Apply @Keep annotation to the data class or add a -keepclassmembers rule for models.
- Enabling R8 full mode without keep rules for reflection-parsed DTOs renames or removes fields in release builds while debug builds pass. Add targeted keep annotations and smoke-test the shrunk release binary.
- Keep explicit R8 consumer rules on reflection-serialized DTO classes or prefer compile-time code-generated serializers, and test release-minified builds against live endpoints before rollout. Debug builds skip shrinking and mask missing keep rules completely.
- Applying broad package-wide keep rules prevents R8 from shrinking unused transitive dependencies, pushing legacy single-DEX or tight main-DEX builds over the 65536 method reference boundary and breaking app startup. Scope keep rules strictly to annotated entrypoints and inspect method counts in the generated mapping report.
- Release shrinking in strict R8 mode strips or renames static Parcelable CREATOR fields when referenced only by framework deserialization, crashing apps during background process restoration. Keep Parcelable CREATOR members explicitly and smoke-test release builds with background process death enabled.
- When R8 builds omit explicit attribute keep rules for SourceFile and LineNumberTable, production crash stack traces lose line numbers and become difficult to symbolicate even with mapping files. Preserve SourceFile and LineNumberTable attributes and renamesourcefileattribute in release rules.
- Aggressive shrinking can silently drop source file and line-number attributes needed for crash triage. Explicitly retain line-number metadata and archive mapping files with every release build artifact.
- Adding a broad package-level keep rule to bypass a single serialization crash silently retains thousands of unused classes and pushes the release binary over store size limits. Replace wildcard rules with targeted member-level keep annotations and verify shrunk mapping size in CI.
