# Candidate: Build Artifact Unpinned Native Toolchain
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Compiling release packages against floating host compiler versions produces non-reproducible binaries that crash with ABI mismatches on older target machines; pin toolchain and libc target versions inside a reproducible build container.
Source Context: Release packaging pipeline for native extensions
Evidence: A minor host compiler upgrade introduced newer symbol versions that caused runtime loader failures on supported LTS deployments.
