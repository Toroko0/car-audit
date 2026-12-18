# Candidate: Build Toolchain Version Pinning Enforcement
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Unpinned compiler toolchain versions introduce silent artifact drift; enforce strict lockfile and toolchain version constraints.
Source Context: multi-developer compilation environment resolving dynamic tool versions
Evidence: Different local JDK and compiler minor versions produced incompatible bytecode artifacts
