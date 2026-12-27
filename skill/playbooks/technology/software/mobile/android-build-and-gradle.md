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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Gradle `api` Transitive Recompilation Cascade**: Using `api(...)` instead of `implementation(...)` across internal feature modules leaks ABI boundaries and forces full downstream recompilation on minor internal changes -> Default to `implementation(...)` and reserve `api(...)` strictly for contract modules.
- **Robolectric `isIncludeAndroidResources` Memory Leak**: Enabling `testOptions { unitTests.isIncludeAndroidResources = true }` in large projects balloons the Gradle test worker heap and causes `OutOfMemoryError` in CI -> Increase `maxHeapSize = "2G"` under `unitTests.all` and use Robolectric 4.10+.
- **Third-Party Native Library `.so` Debug Symbol Strip**: AGP strips debug symbols from all `.so` files in release builds by default, leaving native crashes inside closed-source third-party `.aar` libraries unsymbolicated in Crashlytics/Sentry -> Add `packaging { jniLibs { keepDebugSymbols.add("**/libVendorSDK.so") } }` to preserve vendor symbols.
- **KSP `Isolating` vs `Aggregating` Cache Corruption**: Registering a multi-file aggregating KSP output with `Dependencies(aggregating = false, ...)` corrupts incremental compilation caches and causes runtime `ClassNotFoundException` or `AbstractMethodError` -> Set `Dependencies(aggregating = true, ...)` whenever a processor combines multiple input files.
- **Gradle vectorDrawables.useSupportLibrary**: Enabling `vectorDrawables.useSupportLibrary = true` without `app:srcCompat` or `AppCompatResources.getDrawable()` crashes on API < 21 and fails in notifications/widgets; use `app:srcCompat` or disable when `minSdk >= 21`.
- **AGP META-INF ServiceLoader Exclusion**: Adding `excludes += "META-INF/*"` in `packaging.resources` strips `META-INF/services/**`, breaking `ServiceLoader` discovery (Coroutines `MainDispatcherFactory`, Room, Ktor); exclude only specific license/notice files.
- **AGP generateLocaleConfig Per-App Languages**: Hand-maintaining `android:localeConfig` with locales lacking `values-xx/strings.xml` exposes broken languages in App Languages settings; use AGP `androidResources { generateLocaleConfig = true }`.
- **Jetifier overhead build penalty**: Leaving `android.enableJetifier=true` in `gradle.properties` forces Gradle to scan and rewrite every `.jar`/`.aar` dependency on every build; set `android.enableJetifier=false` and replace any legacy Support-Library dependency.
- **Gradle Configuration Cache Task.project Access**: Enabling `org.gradle.configuration-cache=true` fails builds when custom tasks access `Task.project` or `Project.exec` at execution time; inject `ExecOperations` / `ProviderFactory` / `ValueSource` via `@Inject`.
- **Legacy MultiDex `NoClassDefFoundError` Brick**: Apps with `minSdk < 21` exceeding the 64K Dalvik method limit without `multiDexEnabled = true` and `MultiDexApplication` crash on launch with `NoClassDefFoundError` for classes in `classes2.dex` -> Enable `multiDexEnabled = true`, add `androidx.multidex:multidex`, and extend `MultiDexApplication`.
- **Gradle resolutionStrategy.force Downgrade Risk**: Using `configurations.all { resolutionStrategy.force(...) }` overrides transitive SDK requirements and can downgrade security patches or cause `NoSuchMethodError`; use `platform(...)` BOMs or `strictly(...)` constraints.
- **OkHttp HttpLoggingInterceptor BODY in Release**: Leaving `HttpLoggingInterceptor` at `Level.BODY` in release builds leaks `Authorization` tokens, cookies, and PII to Logcat; gate `Level.BODY` behind `BuildConfig.DEBUG` and call `redactHeader("Authorization")` / `redactHeader("Cookie")`.
