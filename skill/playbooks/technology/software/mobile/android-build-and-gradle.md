---
id: technology/software/mobile/android-build-and-gradle
pillar: technology
subdomain: mobile
tags: ["android", "gradle", "agp", "ksp", "build"]
file_types: ["*.gradle", "*.gradle.kts", "gradle.properties"]
---
# Domain Playbook: Android Build, AGP & Gradle

*Covers: Android Gradle Plugin (AGP), Gradle configuration cache, KSP, desugaring, packaging, and resources.*

## Map
- Inspect `build.gradle.kts`, `settings.gradle.kts`, packaging exclusions, and plugin flags.

## Simulate
- Run clean builds with configuration cache enabled and inspect release artifact shrinkage.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Broad `META-INF/*` exclude | Strips `META-INF/services/**` | `ServiceLoader` runtime crash |
| Volatile KSP args | Timestamps/hashes in `ksp {}` | Full cache invalidation |

## Edge Cases
- Check `nonFinalResIds`, `BuildConfig` defaults, and `multiDexEnabled` for `minSdk < 21`.

## Personas
- **CI Maintainer**: Diagnoses flaky builds and slow incremental compilation.

## Line-Level & Implementation Checks
- Verify `RepositoriesMode.FAIL_ON_PROJECT_REPOS` and avoid `resolutionStrategy.force(...)`.

## Verification Commands
```bash
./gradlew assembleRelease --configuration-cache
```

## Learned Edge Cases
- **[`BuildConfig` BuildCache busting]**: - **`BuildConfig` BuildCache busting**: Injecting `System.currentTimeMillis()` or absolute file paths into `buildConfigField` poisons Gradle Build Cache keys on every build; keep `BuildConfig` deterministic and inject release metadata only in CI release pipelines.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[Dynamic version supply-chain breakage]**: - **Dynamic version supply-chain breakage**: Declaring Gradle dependencies with `+` or `latest.release` breaks reproducible builds and risks silent breaking-API or supply-chain regressions; pin exact versions and use Renovate/Dependabot for controlled updates.
- **[Gradle `androidTest` manifest merging collisions]**: - **Gradle `androidTest` manifest merging collisions**: Defining `android:theme` or `android:name` in `androidTest/AndroidManifest.xml` without `tools:replace` fails `assembleAndroidTest` manifest merging; add `tools:replace="android:theme,android:name"` on `<application>`.
- **[Gradle `api` Transitive Recompilation Cascade]**: Using `api(...)` instead of `implementation(...)` across internal feature modules leaks ABI boundaries and forces full downstream recompilation on minor internal changes -> Default to `implementation(...)` and reserve `api(...)` strictly for contract modules.
- **[Gradle `buildSrc` cache invalidation avalanche]**: - **Gradle `buildSrc` cache invalidation avalanche**: Placing volatile versions or build logic in `buildSrc/` invalidates the build-script classpath and remote/local cache for every module on any edit; move versions to `libs.versions.toml` and build logic to `includeBuild("build-logic")`.
- **[Gradle Configuration Cache Task.project Access]**: Enabling `org.gradle.configuration-cache=true` fails builds when custom tasks access `Task.project` or `Project.exec` at execution time; inject `ExecOperations` / `ProviderFactory` / `ValueSource` via `@Inject`.
- **[Gradle Configuration Cache execution break]**: - **Gradle Configuration Cache execution break**: Calling `project.exec`, `System.getenv()`, or `project.tasks` at task execution time breaks `org.gradle.configuration-cache=true`; use `providers.exec { }` and `providers.environmentVariable(...)`.
- **[Gradle Core Library Desugaring MultiDex]**: Enabling `isCoreLibraryDesugaringEnabled = true` with `minSdk < 21` without `multiDexEnabled = true` fails dexing; set `multiDexEnabled = true` in `defaultConfig` whenever `minSdk < 21`.
- **[Gradle FAIL_ON_PROJECT_REPOS Third-Party Plugins]**: Enabling `RepositoriesMode.FAIL_ON_PROJECT_REPOS` in `settings.gradle.kts` fails builds when third-party plugins inject project-level `repositories {}`; remove project-level `repositories {}` or temporarily use `PREFER_SETTINGS`.
- **[Gradle isReturnDefaultValues False]**: Setting `testOptions.unitTests.isReturnDefaultValues = true` makes unmocked Android framework calls return `null`/`0` instead of throwing, hiding broken test assumptions; keep it `false` and mock or use Robolectric explicitly.
- **[Gradle KSP Dynamic Arg Cache Invalidation]**: Passing volatile values (timestamps, git hashes) into `ksp { arg(...) }` invalidates incremental KSP processing on every build; keep KSP args deterministic and inject volatile metadata via `BuildConfig` or assets.
- **[Gradle resolutionStrategy.force Downgrade Risk]**: Using `configurations.all { resolutionStrategy.force(...) }` overrides transitive SDK requirements and can downgrade security patches or cause `NoSuchMethodError`; use `platform(...)` BOMs or `strictly(...)` constraints.
- **[Gradle vectorDrawables.useSupportLibrary]**: Enabling `vectorDrawables.useSupportLibrary = true` without `app:srcCompat` or `AppCompatResources.getDrawable()` crashes on API < 21 and fails in notifications/widgets; use `app:srcCompat` or disable when `minSdk >= 21`.
- **[Java 8 `java.time` desugaring `NoClassDefFoundError`]**: - **Java 8 `java.time` desugaring `NoClassDefFoundError`**: Using `java.time` (`LocalDate`, `Instant`) on `minSdk < 26` without `coreLibraryDesugaringEnabled = true` compiles cleanly but crashes on Android 7.x; enable `coreLibraryDesugaringEnabled = true` and add `desugar_jdk_libs`.
- **[Jetifier overhead build penalty]**: - **Jetifier overhead build penalty**: Leaving `android.enableJetifier=true` in `gradle.properties` forces Gradle to scan and rewrite every `.jar`/`.aar` dependency on every build; set `android.enableJetifier=false` and replace any legacy Support-Library dependency.
- **[KAPT incremental compilation penalty]**: - **KAPT incremental compilation penalty**: Using legacy `kotlin-kapt` for Room/Hilt/Glide generates Java stubs and breaks Kotlin incremental compilation; migrate to `ksp` to restore fast incremental builds.
- **[KSP `Isolating` vs `Aggregating` Cache Corruption]**: Registering a multi-file aggregating KSP output with `Dependencies(aggregating = false, ...)` corrupts incremental compilation caches and causes runtime `ClassNotFoundException` or `AbstractMethodError` -> Set `Dependencies(aggregating = true, ...)` whenever a processor combines multiple input files.
- **[Legacy MultiDex `NoClassDefFoundError` Brick]**: Apps with `minSdk < 21` exceeding the 64K Dalvik method limit without `multiDexEnabled = true` and `MultiDexApplication` crash on launch with `NoClassDefFoundError` for classes in `classes2.dex` -> Enable `multiDexEnabled = true`, add `androidx.multidex:multidex`, and extend `MultiDexApplication`.
- **[Multi-module library resource overwrite collision]**: - **Multi-module library resource overwrite collision**: Omitting `resourcePrefix` in library modules lets generic names (`ic_logo`, `title`) silently overwrite or be overwritten by the app module; enforce `android { resourcePrefix = "lib_..." }` in library `build.gradle.kts`.
- **[OkHttp HttpLoggingInterceptor BODY in Release]**: Leaving `HttpLoggingInterceptor` at `Level.BODY` in release builds leaks `Authorization` tokens, cookies, and PII to Logcat; gate `Level.BODY` behind `BuildConfig.DEBUG` and call `redactHeader("Authorization")` / `redactHeader("Cookie")`.
- **[Robolectric `isIncludeAndroidResources` Memory Leak]**: Enabling `testOptions { unitTests.isIncludeAndroidResources = true }` in large projects balloons the Gradle test worker heap and causes `OutOfMemoryError` in CI -> Increase `maxHeapSize = "2G"` under `unitTests.all` and use Robolectric 4.10+.
- **[StrictMode VmPolicy detectLeakedClosableObjects in Debug Builds]**: Unclosed `Closeable` streams, cursors, or sockets silently leak file descriptors until GC finalization, causing `Too many open files` crashes in production -> Enable `StrictMode.VmPolicy.Builder().detectLeakedClosableObjects().penaltyLog()` in `BuildConfig.DEBUG` builds and wrap all `Closeable` resources in Kotlin `.use { ... }` or Java `try-with-resources`.
- **[Third-Party Native Library `.so` Debug Symbol Strip]**: AGP strips debug symbols from all `.so` files in release builds by default, leaving native crashes inside closed-source third-party `.aar` libraries unsymbolicated in Crashlytics/Sentry -> Add `packaging { jniLibs { keepDebugSymbols.add("**/libVendorSDK.so") } }` to preserve vendor symbols.
- **[Transitive dependency exclusion `NoClassDefFoundError`]**: - **Transitive dependency exclusion `NoClassDefFoundError`**: Blindly calling `exclude(...)` in `build.gradle.kts` strips transitive classes that 3rd-party SDKs still invoke at runtime; use `platform(...)` BOMs or `constraints { }` for version alignment instead.
- **[WifiManager startScan]**: Deprecated and severely rate-limited on modern OS -> Use WifiNetworkSpecifier or NetworkRequest for targeted connections
- Hardcoding sensitive API keys or signing secrets directly inside Kotlin string constants allows attackers to extract secrets via APK decompilation (jadx/apktool). Fix: Store secrets in native C/C++ libraries via NDK or inject them securely at build time via environment variables and Gradle BuildConfig.
- Injecting current build timestamps or git hashes directly into BuildConfig fields on every task busts incremental caching and forces unnecessary full recompiles. Compute dynamic metadata only for release variants.
- Enable non-transitive R classes and keep resource shrinking active on large multi-module Android builds to prevent duplicate symbol bloat and slow incremental compilation. Transitive R generation recompiles downstream modules needlessly.

