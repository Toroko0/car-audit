# Candidate: Dependency Provenance Verification Failure Prevention
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Unverified package registries permit supply chain artifact tampering; require cryptographic hash locking and SLSA provenance checks.
Source Context: CI build pipeline resolving external third-party registry packages
Evidence: Compromised upstream dependency introduced malicious payload during build
