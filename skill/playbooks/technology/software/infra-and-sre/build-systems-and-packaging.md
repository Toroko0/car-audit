---
id: technology/software/infra-and-sre/build-systems-and-packaging
pillar: technology
subdomain: software
tags: [gradle, maven, npm, pyproject, cargo, build-systems, packaging]
file_types: ["build.gradle", "build.gradle.kts", "settings.gradle.kts", "gradle.properties", "pom.xml", "package.json", "pyproject.toml", "Cargo.toml", "Makefile", "CMakeLists.txt"]
---
# Domain Playbook: Build Systems & Packaging

*Covers: Gradle/Maven, npm/pnpm/yarn, Python `pyproject.toml`, Cargo, Make/CMake configs, dependency resolution, ABI/SDK target matrices, and reproducible build caching.*

## Map
- **Manifest & Lockfile Boundary**: Direct version constraints (`build.gradle.kts`, `package.json`, `pyproject.toml`, `Cargo.toml`) vs pinned transitive lockfiles (`gradle.lockfile`, `package-lock.json`, `Cargo.lock`).
- **Toolchain & Target Matrix**: JDK/Kotlin/AGP versions, Node `engines`, Python `requires-python`, Rust MSRV, and native ABI/architecture targets (`arm64-v8a`, `x86_64`).
- **Build & Packaging Lifecycle**: Dependency resolution -> codegen/annotation processing -> compile/bundle -> test -> artifact/wheel/APK signing & publishing.
- **Repository & Supply-Chain Trust**: Private/public registry order, checksum verification, and build-script execution (`postinstall`, Gradle plugins).

## Simulate
- **Clean-Machine Reproducible Build**: Run build in a fresh container with empty local cache (`--no-build-cache` / `npm ci` / `cargo build --locked`); verify zero network-dependent floating versions (`+`, `latest`, `>=` without lockfile) and deterministic outputs.
- **Dependency Conflict & Version Alignment**: Inspect transitive dependency resolution (`./gradlew dependencies`, `npm ls`, `pip check`); flag duplicate native libraries, conflicting ABI versions, or silent major-version upgrades.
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

## Edge Cases
- **Gradle configuration cache & stale inputs**: Custom tasks reading `System.getenv()` or timestamps at configuration time invalidate build cache or serve stale outputs.
- **Monorepo workspace hoisting leaks**: Phantom dependencies work locally because hoisted into root `node_modules`, then fail in isolated Docker/prod builds.
- **16KB page-size alignment (Android 15+)**: Native `.so` libraries compiled with older NDK/linker flags fail installation on 16KB-page ARM64 devices.
- **PEP 517 / `pyproject.toml` editable vs wheel parity**: Tests pass against editable source tree (`pip install -e .`) while built wheel omits non-`.py` data files (`MANIFEST.in` / `package-data`).

## Personas
- **Fresh-Runner CI Builder**: Clones repo on a clean 7 GB RAM container with `--offline` or `--locked` and zero global tool installs.
- **Release-Only Crash Hunter**: Runs `assembleRelease` / `npm run build` with full R8/tree-shaking to expose missing keep rules and phantom deps.
- **ABI & Toolchain Matrix Auditor**: Cross-compiles for `arm64-v8a` + `x86_64` or Node 20 + 22 to catch native linker and engine mismatches.
- **Supply-Chain Pinning Skeptic**: Greps every manifest for `+`, `*`, `latest`, and unpinned plugin repositories.

## Line-Level & Implementation Checks
- **No dynamic `+` / `*` / `latest` versions**: Inspect `dependencies` and `plugins` blocks in `build.gradle*`, `package.json`, `pyproject.toml`, and `Cargo.toml` for dynamic ranges (`+`, `*`, `latest`) lacking a committed lockfile.
- **Gradle/JVM & CI memory bounds**: Check `gradle.properties` sets bounded `org.gradle.jvmargs=-Xmx...` and `org.gradle.workers.max` fitting CI runner RAM, and `gradle/wrapper/gradle-wrapper.properties` pins `distributionSha256Sum`.
- **R8/ProGuard & wheel `package-data` completeness**: Verify `isMinifyEnabled = true` release blocks pair with explicit `proguard-rules.pro` keep rules for reflection/JSON/JNI classes, and `pyproject.toml` includes non-code assets via `[tool.setuptools.package-data]`.
- **No phantom or missing `engines`/`requires-python`**: Confirm every imported package is declared in the owning workspace `package.json` / `pyproject.toml` and toolchain constraints (`engines`, `jvmToolchain`, `rust-version`) are explicit.

## Verification Commands
- `./gradlew dependencies --configuration releaseRuntimeClasspath` / `npm ls --all` / `pip check` — verifies dependency resolution and conflict-free transitive trees.
- `./gradlew assembleRelease testDebugUnitTest` / `cargo build --locked` / `npm ci && npm run build` — verifies reproducible locked build and release packaging.
- `python3 -m build --wheel && twine check dist/*` — validates Python wheel packaging and metadata completeness.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **R8 nested DTO silent nullification (Gson/Moshi)**: Applying `@Keep` only to a top-level DTO lets R8 obfuscate nested/inner classes in release builds, silently nullifying fields; use `kotlinx.serialization`/Moshi CodeGen or annotate all nested DTOs with `@Keep`.
