# Candidate: Blind SSRF Port Scanning
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Do not expose the exact response time or verbose error messages for outbound webhooks, which attackers use for blind internal port scanning.
Source Context: External URL fetching service
Evidence: An attacker mapped the internal VPC network by sending webhooks to internal IPs and measuring if the connection timed out or rejected instantly.
