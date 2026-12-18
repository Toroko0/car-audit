# Candidate: Signature Algorithm Downgrade
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Hardcode the expected signature algorithm (e.g., HMAC-SHA256) in the verification logic; do not blindly trust the algorithm specified by the client header.
Source Context: Webhook signature validation
Evidence: An attacker bypassed authentication by sending a webhook with `alg: none` and an empty signature, which the naive verifier accepted.
