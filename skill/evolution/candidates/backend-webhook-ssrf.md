# Candidate: Blind SSRF via Webhooks
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Strictly validate outgoing webhook URLs against an allowlist and block resolution to internal IP ranges (e.g., 10.x.x.x, 169.254.x.x, localhost).
Source Context: User-configured outbound webhooks
Evidence: An attacker configured a webhook to target the AWS metadata service (169.254.169.254) and stole EC2 instance credentials.
