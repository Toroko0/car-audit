---
id: technology/software/infra-and-sre/build-systems-and-packaging
pillar: technology
subdomain: software
tags: [gradle, npm, pyproject, cargo, build-systems]
file_types: ["build.gradle", "build.gradle.kts", "settings.gradle.kts", "gradle.properties", "*.versions.toml", "pom.xml", "package.json", "pyproject.toml", "Cargo.toml", "Makefile", "CMakeLists.txt"]
---
# Domain Playbook: Build Systems & Packaging

*Covers: Gradle/Maven, `libs.versions.toml` version catalogs, npm/pnpm/yarn, Python `pyproject.toml`, Cargo, Make/CMake configs, dependency resolution, ABI/SDK target matrices, and reproducible build caching.*

## Map
- **Manifest, Catalog & Lockfile Boundary**: Direct version constraints (`build.gradle.kts`, `libs.versions.toml` `[versions]`/`[libraries]`/`[bundles]`/`[plugins]`, `package.json`, `pyproject.toml`, `Cargo.toml`) vs pinned transitive lockfiles (`gradle.lockfile`, `package-lock.json`, `Cargo.lock`).
- **Toolchain & Target Matrix**: JDK/Kotlin/AGP versions, Node `engines`, Python `requires-python`, Rust MSRV, and native ABI/architecture targets (`arm64-v8a`, `x86_64`).
- **Build & Packaging Lifecycle**: Dependency resolution -> codegen/annotation processing -> compile/bundle -> test -> artifact/wheel/APK signing & publishing.
- **Repository & Supply-Chain Trust**: Private/public registry order, checksum verification, and build-script execution (`postinstall`, Gradle plugins).

## Simulate
- **Clean-Machine Reproducible Build**: Run build in a fresh container with empty local cache (`--no-build-cache` / `npm ci` / `cargo build --locked`); verify zero network-dependent floating versions (`+`, `latest`, `>=` without lockfile) and deterministic outputs.
- **Dependency Conflict & Catalog Alignment**: Inspect transitive dependency resolution (`./gradlew dependencies`, `npm ls`, `pip check`) and `libs.versions.toml` `[versions]` keys across KAPT/KSP/Compose plugins; flag hardcoded coordinates, duplicate native libraries, or silent major-version upgrades.
- **Resource & OOM Build Sizing**: Check Gradle daemon `org.gradle.jvmargs` (`-Xmx`), Node `NODE_OPTIONS`, and parallel worker caps against CI runner RAM (`7 GB` GitHub hosted); unbounded parallelism triggers exit `137` OOM kills.
- **Release vs Debug Parity**: Compare debug vs release build configs (ProGuard/R8 shrinking, tree-shaking, CMake `-O2`, `NDEBUG`); verify release minification doesn't strip reflection-loaded classes or break native JNI symbols.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Dynamic `+` or unpinned plugin versions | Upstream publishes breaking patch/minor release | Builds fail overnight with zero repo commits |
| Missing `minifyEnabled` / R8 keep rules | Release APK crashes on `ClassNotFoundException` | Works in debug build, crashes immediately in production release |
| Unbounded Gradle/Make `-j` parallelism | CI runner has 2 vCPUs and 7 GB RAM | Fork-bombing compiler workers triggers `OOMKill` (exit `137`) |
| `postinstall` / build script network calls | Package registry or GitHub rate-limits CI | Flaky builds and arbitrary code execution risk during install |
| Mismatched `compileSdk` / `targetSdk` / NDK | Third-party AAR or C++ lib targets newer ABI | Silent runtime `UnsatisfiedLinkError` on older devices |
| Missing `package-lock.json` / `--locked` | `npm install` or `cargo build` mutates lockfile in CI | Different dependency trees tested in CI vs shipped to prod |
| Version catalog coordinate drift | Hardcoded `group:artifact:version` in `build.gradle.kts` | Bypasses `libs.versions.toml`; causes duplicate/unaligned plugin & runtime versions |

## Edge Cases
- **Gradle configuration cache & stale inputs**: Custom tasks reading `System.getenv()` or timestamps at configuration time invalidate build cache or serve stale outputs.
- **Gradle version catalog collisions & BOMs**: Multiple `versionCatalogs` in `settings.gradle.kts` with colliding aliases, orphaned `[versions]`/`[libraries]` entries, or `platform(...)` BOMs missing `version.ref` alignment.
- **Monorepo workspace hoisting leaks**: Phantom dependencies work locally because hoisted into root `node_modules`, then fail in isolated Docker/prod builds.
- **16KB page-size alignment (Android 15+)**: Native `.so` libraries compiled with older NDK/linker flags fail installation on 16KB-page ARM64 devices.
- **PEP 517 / `pyproject.toml` editable vs wheel parity**: Tests pass against editable source tree (`pip install -e .`) while built wheel omits non-`.py` data files (`MANIFEST.in` / `package-data`).

## Personas
- **Fresh-Runner CI Builder**: Clones repo on a clean 7 GB RAM container with `--offline` or `--locked` and zero global tool installs.
- **Release-Only Crash Hunter**: Runs `assembleRelease` / `npm run build` with full R8/tree-shaking to expose missing keep rules and phantom deps.
- **ABI & Toolchain Matrix Auditor**: Cross-compiles for `arm64-v8a` + `x86_64` or Node 20 + 22 to catch native linker and engine mismatches.
- **Supply-Chain Pinning Skeptic**: Greps every manifest and `libs.versions.toml` for `+`, `*`, `latest`, hardcoded coordinates, and unpinned plugin repositories.

## Line-Level & Implementation Checks
- **No dynamic `+` / `*` / `latest` versions**: Inspect `dependencies`, `plugins`, and `*.versions.toml` blocks in `build.gradle*`, `libs.versions.toml`, `package.json`, `pyproject.toml`, and `Cargo.toml` for dynamic ranges (`+`, `*`, `latest`) lacking a committed lockfile.
- **Version catalog alignment**: When `libs.versions.toml` is present, verify no hardcoded `group:artifact:version` strings exist in `build.gradle(.kts)`, every `version.ref` key resolves in `[versions]`, and plugin/runtime versions (e.g., Kotlin + KSP) share one `[versions]` key.
- **Gradle/JVM & CI memory bounds**: Check `gradle.properties` sets bounded `org.gradle.jvmargs=-Xmx...` and `org.gradle.workers.max` fitting CI runner RAM, and `gradle/wrapper/gradle-wrapper.properties` pins `distributionSha256Sum`.
- **R8/ProGuard & wheel `package-data` completeness**: Verify `isMinifyEnabled = true` release blocks pair with explicit `proguard-rules.pro` keep rules for reflection/JSON/JNI classes, and `pyproject.toml` includes non-code assets via `[tool.setuptools.package-data]`.
- **No phantom or missing `engines`/`requires-python`**: Confirm every imported package is declared in the owning workspace `package.json` / `pyproject.toml` and toolchain constraints (`engines`, `jvmToolchain`, `rust-version`) are explicit.

## Verification Commands
- `./gradlew dependencies --configuration releaseRuntimeClasspath` / `npm ls --all` / `pip check` — verifies dependency resolution and conflict-free transitive trees.
- `./gradlew assembleRelease testDebugUnitTest` / `cargo build --locked` / `npm ci && npm run build` — verifies reproducible locked build and release packaging.
- `python3 -m build --wheel && twine check dist/*` — validates Python wheel packaging and metadata completeness.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **R8 nested DTO silent nullification (Gson/Moshi)**: Applying `@Keep` only to a top-level DTO lets R8 obfuscate nested/inner classes in release builds, silently nullifying fields; use `kotlinx.serialization`/Moshi CodeGen or annotate all nested DTOs with `@Keep`.
- **Cargo Dependency Lockfile Missing**: Always commit Cargo.lock to version control for reproducible dependency graphs.
- **Dockerfile Timestamp Cache Busting**: Avoid inserting volatile timestamps or dynamic build dates into intermediate Dockerfile layers, as non-deterministic instructions invalidate layer caching and slow down CI builds.
- **Git Submodule Detached HEAD Drops Unpushed Commits**: Editing files inside a Git submodule without checking out a branch commits to a detached `HEAD`, which `git submodule update` silently orphans. Always check out a named branch inside the submodule before committing and push the submodule before the superproject.
- **Gradle Dynamic Version Range Non-Determinism**: Never use dynamic version ranges (e.g., `1.+`) in Gradle or Maven dependency declarations, because dynamic resolution breaks reproducible builds and risks silent dependency breakage.
- **Build Toolchain Version Pinning Enforcement**: Unpinned compiler toolchain versions introduce silent artifact drift; enforce strict lockfile and toolchain version constraints.
- **Dockerfile Layer Copy Cache Invalidation Thrashing**: Copying full application source code before installing dependency manifests in Dockerfiles invalidates dependency layer cache on every code change. Copy dependency manifests first and run package installation before copying source code.
- **Maven BOM Omission**: Declare dependency management BOMs in multi-module Maven projects to prevent version conflicts.
- **PNPM Strict Hoisting**: Configure explicit hoisting settings when migrating monorepos to PNPM.
- **Python Pip Install Hash Pinning**: Pin Python package dependencies with exact cryptographic hashes (`--hash=sha256:...`) in requirements files to prevent package tampering and supply-chain replacement during installation.
- **Terraform State Lock Contention in CI/CD Parallel Pipeline Runs**: Running parallel Terraform apply pipelines without distributed state locking causes remote state corruption -> Configure DynamoDB state locking with S3 backend.
- Compiling release packages against floating host compiler versions produces non-reproducible binaries that crash with ABI mismatches on older target machines; pin toolchain and libc target versions inside a reproducible build container.
- When CI jobs fetch unchanged packages fresh on every run, builds slow down sharply and break on brief registry timeouts; cache dependencies keyed strictly on lockfile hashes.
- Installing floating semver ranges in release builds with npm install instead of strict lockfile enforcement pulls untested transitive patches straight into production bundles. Commit lockfiles and run clean immutable installs such as npm ci inside continuous integration builds.
- Strip embedded build timestamps, random file ordering, and host absolute paths from release packaging steps by honoring SOURCE_DATE_EPOCH. Non-deterministic builds prevent verifying that published binaries match audited source commits.
- Running package installs without enforcing frozen lockfiles lets upstream patch releases alter builds silently between identical commits. Use deterministic lockfile-strict install commands inside CI builds.
- Rebuilding Docker images with aggressive layer caching on OS package installation commands preserves outdated base libraries containing known vulnerabilities across releases. Periodically rebuild images without layer cache and pin base image digests updated by automated scanners.
- Shipping compiled applications inside full SDK builder images balloons container pull times and leaves compilers and build caches inside production containers; copy only runtime artifacts into a minimal distroless or slim final stage.
- Uploading multi-platform build artifacts sequentially to a live release endpoint leaves consumers seeing mismatched binaries and checksums if a later upload fails. Stage the complete artifact set and manifest in a temporary location, verify hashes, then promote atomically.
- When branch-scoped artifact caches hit the repository storage quota ceiling, least-recently-used eviction silently drops main-branch dependency caches and causes sudden multi-minute build-time spikes across pull requests. Scope cache keys tightly by lockfile hash, prune obsolete branch caches, and monitor cache hit rates.
- Omitting an explicit permissions block in automated packaging workflows lets the default repository token inherit write access across unrelated scopes. Declare a read-only top-level permissions block and grant package write scope strictly on the final publish job.
- Standard 32-bit archive headers silently truncate or fail extraction once bundled artifacts cross the four-gigabyte size limit or 65535 entry count. Enable zip64 or pax extended headers explicitly in packaging plugins and verify extraction on oversized synthetic fixtures in CI.
- Packaging compiled binaries with default unstripped debug symbols inflates artifact size and exposes internal source paths and function names to downstream users. Strip public release binaries while archiving matching symbol maps separately in a private crash-analysis store.
- When a packaging pipeline embeds live build timestamps or random file ordering into compiled archives, rebuilding a previous commit produces different checksums and blocks safe rollback verification. Enable deterministic archive ordering and pin source timestamps from the commit metadata so identical commits yield identical digests.
- When packaging scripts archive build outputs using default host metadata, local user IDs and timestamps leak into release bundles and break reproducible checksum comparisons. Normalize archive ownership, file permissions, and modification timestamps during packaging so identical sources yield identical artifacts.
- Deeply nested dependency caches inside packaging pipelines pass on Unix runners but fail abruptly on Windows agents when absolute paths cross legacy character ceilings. Pin build workspaces to short root paths and flatten intermediate archive directories.

- **[AGP 9 `optimization` Block & npm Build-Plugin Placement]**: Audit AGP 9 `optimization { enable = true; packageScope = ... }` alongside legacy `isMinifyEnabled = true` when checking release shrinking/signing, and flag build-only tools (e.g., bundler and CSS plugins) placed in `dependencies` instead of `devDependencies` because they inflate production `npm audit` exposure.
