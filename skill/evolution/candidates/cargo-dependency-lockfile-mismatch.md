# Candidate: Cargo Dependency Lockfile Missing
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Always commit Cargo.lock to version control for reproducible dependency graphs.
Source Context: Rust cargo workspace configuration
Evidence: CI build resolved unexpected minor crate versions without lockfile.
