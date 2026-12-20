# Candidate: Single-Key Secret Rotation Causes Instant Auth Outage
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Replacing a production API key or signing secret in place without an overlapping dual-key validity window breaks every running worker and cached client holding the previous value immediately. Issue the new key alongside the active one, roll consumers forward, then revoke the retired key.
Source Context: Automated credential rotation for internal service tokens
Evidence: Rotating a shared signing key directly triggers immediate authentication failures across pods awaiting rolling restarts.
