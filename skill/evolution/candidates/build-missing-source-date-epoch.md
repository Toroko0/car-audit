# Candidate: Build Systems Ignore Non-Deterministic Timestamps Breaking Reproducible Hashes
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Strip embedded build timestamps, random file ordering, and host absolute paths from release packaging steps by honoring SOURCE_DATE_EPOCH. Non-deterministic builds prevent verifying that published binaries match audited source commits.
Source Context: Release pipeline producing different archive checksums on every identical rebuild
Evidence: Security verification flagged mismatched artifact hashes across identical tags; enabling sorted archive entries and SOURCE_DATE_EPOCH produced bit-identical outputs.
