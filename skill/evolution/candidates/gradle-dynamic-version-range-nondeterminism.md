# Candidate: Gradle Dynamic Version Range Non-Determinism
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Never use dynamic version ranges (e.g., `1.+`) in Gradle or Maven dependency declarations, because dynamic resolution breaks reproducible builds and risks silent dependency breakage.
Source Context: Gradle build configuration file dependency block
Evidence: A production build failed unexpectedly because an upstream library released a breaking minor patch that matched the dynamic wildcard version range defined in `build.gradle`.
