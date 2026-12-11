---
id: technology/software/infra-and-sre/gradle-version-catalog
pillar: technology
subdomain: infra-and-sre
tags:
  - gradle
  - version-catalog
  - toml
  - dependencies
  - build-systems
file_types:
  - "*.versions.toml"
---

# Domain Playbook: Gradle Version Catalog

*Covers: `libs.versions.toml` dependency declarations, version alignment, plugin aliases, and catalog drift against Gradle build scripts.*

## Map
- Inventory `[versions]`, `[libraries]`, `[bundles]`, and `[plugins]` tables.
- Cross-reference every `libs.*` / `libs.plugins.*` alias used in `build.gradle(.kts)` and `settings.gradle(.kts)`.

## Simulate
- **Clean-room build:** Resolve `releaseRuntimeClasspath` and `testRuntimeClasspath` without local Gradle caches.
- **Version bump:** Upgrade a shared `[versions]` key (e.g., Kotlin or AGP) and trace transitive compatibility across KAPT/KSP/Compose plugins.

## Typical Failures
| Failure Mode | Trigger | Impact | Fix |
| :--- | :--- | :--- | :--- |
| Hardcoded coordinate drift | `implementation("group:artifact:1.0")` in `build.gradle.kts` | Bypasses catalog; duplicate/conflicting versions | Move coordinate to `[libraries]` and reference `libs.*` |
| Orphaned catalog entries | Removed dependency still in `libs.versions.toml` | Dead metadata; misleading Renovate/Dependabot PRs | Prune unused `[versions]`/`[libraries]` entries |
| Unaligned plugin/runtime versions | Kotlin plugin version != stdlib/KSP version | Compilation or runtime `NoSuchMethodError` | Share one `[versions]` key across plugin and library |

## Line-Level & Implementation Checks
- Verify no hardcoded `group:artifact:version` strings exist in `build.gradle(.kts)` when a catalog is present.
- Verify `version.ref` keys exist in `[versions]`.
- Check for dynamic `+` or `latest.release` version specifiers.

## Edge Cases
- Multiple catalogs (`settings.gradle.kts` `versionCatalogs`) with colliding alias names.
- BOM (`platform(...)`) entries missing `version.ref` alignment with non-BOM artifacts.

## Personas
- **New Contributor:** Adds a dependency directly in `app/build.gradle.kts` instead of `libs.versions.toml`.
- **CI Bot (Renovate/Dependabot):** Bumps a `[versions]` key that breaks an unlinked plugin.

## Learned Edge Cases
- None yet.

## Verification Commands
```bash
./gradlew dependencies --configuration releaseRuntimeClasspath
```
