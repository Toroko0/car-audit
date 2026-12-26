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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **PathClassLoader Native Libs Extraction False**: Setting `extractNativeLibs="false"` in the manifest fails if native `.so` libraries are not page-aligned (4KB) in the APK, causing `UnsatisfiedLinkError` -> Ensure zipalign is configured correctly with `-p` flag to page-align shared libraries.
- **Debug keystore accidental release leak**: Falling back to `~/.android/debug.keystore` in release `signingConfig` lets anyone re-sign and overwrite the app; inject release signing via CI secrets and assert the release SHA-256 differs from the debug keystore.
- **APK Signature Scheme v2/v3 Disablement Tampering**: Setting `v2SigningEnabled = false` or `v3SigningEnabled = false` falls back to v1 JAR signing, exposing APKs to Janus DEX-injection and zip-metadata tampering -> Keep v2/v3/v4 signing enabled.
- **AGP shrinkResources Stripping Resources.getIdentifier() Targets**: Declare dynamically looked-up resources (via `Resources.getIdentifier()`) in `res/raw/keep.xml` using `tools:keep` when `isShrinkResources = true` is enabled in release builds.
- **R8 Enum `@SerializedName` Deserialization Crash**: Using `@SerializedName` or `@Json` on Kotlin `enum class` constants without R8 keep rules strips `values()`/`valueOf()` or enum fields in release builds, causing `NullPointerException` or `JsonSyntaxException` in Retrofit/Gson -> Add `-keepclassmembers enum * { *; }` (or `@Keep` on serialized enums) in `proguard-rules.pro`.
- **R8 Obfuscation**: Enabling minifyEnabled true without @Keep on data classes -> Serialization libraries crash at runtime trying to parse JSON into stripped fields; use @Keep or explicit ProGuard rules for network models.
- **R8 full-mode default constructor stripping**: Even when a class is kept via `-keep class Foo`, R8 full mode strips its no-arg constructor unless `void <init>();` is specified; include `<init>()` for reflection-instantiated classes.
- **AGP 8.0+ Disabling BuildConfig Generation by Default**: Explicitly enable `buildFeatures { buildConfig = true }` in `build.gradle` / `build.gradle.kts` for modules that reference `BuildConfig.DEBUG` or custom `buildConfigField` values on AGP 8.0+.
- **AGP 8.0+ android.nonFinalResIds=true Breaking Java switch on R.id**: Replace Java `switch` statements on `R.id.*` (or other `R.*` constants) with `if/else` chains when targeting AGP 8.0+, where `android.nonFinalResIds=true` is enabled by default.
- R8 strips data class fields accessed only via reflection by JSON serializers, causing silent empty API responses. Fix: Apply @Keep annotation to the data class or add a -keepclassmembers rule for models.
- **Gson `TypeToken` generic signature erasure**: R8 strips generic `Signature` attributes by default, causing `TypeToken<List<MyModel>>` to deserialize as `LinkedTreeMap` and throw `ClassCastException` in release builds; add `-keepattributes Signature` in `proguard-rules.pro`.
- When R8 builds omit explicit attribute keep rules for SourceFile and LineNumberTable, production crash stack traces lose line numbers and become difficult to symbolicate even with mapping files. Preserve SourceFile and LineNumberTable attributes and renamesourcefileattribute in release rules.
