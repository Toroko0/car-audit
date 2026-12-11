---
id: technology/software/mobile/proguard-r8-rules
pillar: technology
subdomain: mobile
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
- Inventory `-keep`, `-keepclassmembers`, `-keepattributes`, and `-dontwarn` directives.
- Map reflection, JNI, Room/Retrofit/Moshi/Gson, and embedded runtime callbacks to their keep rules.

## Simulate
- **Release R8 full-mode shrink:** Build release APK/AAB with `android.r8.strictFullModeForKeepRules=true` and `isMinifyEnabled = true`.
- **Cold-start & serialization trace:** Exercise reflection-heavy paths (JSON parsing, DB migrations, native/scripting bridges) on a minified build.

## Typical Failures
| Failure Mode | Trigger | Impact | Fix |
| :--- | :--- | :--- | :--- |
| Broad `-dontwarn <pkg>.**` | Suppressing third-party R8 warnings globally | Masks real missing-class `NoClassDefFoundError` at runtime | Scope `-dontwarn` to exact missing optional classes |
| Missing reflection/JNI keep | Class/method only called via reflection or JNI | `ClassNotFoundException` or `NoSuchMethodError` in release | Add targeted `-keep` / `-keepclassmembers` rule |
| `strictFullModeForKeepRules=false` | Legacy non-full-mode assumptions in `gradle.properties` | Fails or breaks when AGP enforces R8 full mode | Test with `strictFullModeForKeepRules=true` and tighten rules |

## Line-Level & Implementation Checks
- Flag any wildcard `-dontwarn **.**` or `-dontwarn <root_pkg>.**`.
- Verify `-keepattributes` preserves `Signature`, `InnerClasses`, `EnclosingMethod` if generic JSON/reflection is used.
- Confirm `consumer-rules.pro` vs `proguard-rules.pro` separation for library modules.

## Edge Cases
- Debug-only test classes or annotation processors leaking into release keep rules.
- Embedded runtime bridges (e.g., Python/JS/JNI) where method signatures are looked up by string name.

## Personas
- **Release Engineer:** Enables `isMinifyEnabled = true` and silences all R8 warnings with `-dontwarn` to unblock CI.
- **QA Tester:** Only tests `debug` builds; `release` crashes on first JSON/DB call.

## Learned Edge Cases
- None yet.

## Verification Commands
```bash
./gradlew assembleRelease --dry-run
```
