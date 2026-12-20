# Candidate: DNS CNAME Subdomain Takeover
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Promptly prune dangling DNS CNAME records pointing to decommissioned third-party cloud SaaS endpoints to prevent malicious subdomain takeover attacks.
Source Context: DNS zone file management records
Evidence: An attacker registered an abandoned third-party cloud bucket linked by a forgotten CNAME record, successfully impersonating the enterprise subdomain to phish user credentials.
