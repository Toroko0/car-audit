# Candidate: Non-Atomic Artifact Publishing Exposes Partial Release Sets

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Uploading multi-platform build artifacts sequentially to a live release endpoint leaves consumers seeing mismatched binaries and checksums if a later upload fails. Stage the complete artifact set and manifest in a temporary location, verify hashes, then promote atomically.
Source Context: Automated CI release pipelines publishing multi-artifact software packages.
Evidence: Supply-chain and risk management frameworks recommend integrity verification and atomic promotion to prevent inconsistent release states.
