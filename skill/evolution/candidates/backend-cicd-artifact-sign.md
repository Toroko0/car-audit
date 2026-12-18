# Candidate: Unsigned Build Artifacts
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Cryptographically sign container images and build artifacts in CI, and enforce signature verification at deployment time.
Source Context: Production deployment controller
Evidence: A compromised registry allowed an attacker to replace a production image tag with a malicious payload without detection.
