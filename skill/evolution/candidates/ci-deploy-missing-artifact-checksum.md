# Candidate: CI Deploy Pipeline Missing Artifact Checksum Verify
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Passing packaged release artifacts between build and deploy stages without verifying cryptographic checksums hides truncated transfers and supply-chain swaps. Verify SHA-256 hashes before promotion.
Source Context: CI-CD release artifact integrity gate
Evidence: Transient download truncation ships a broken archive that fails only at startup unzip.
