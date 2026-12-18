# Candidate: Following Malicious Redirects
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Limit or completely disable following HTTP redirects (301/302) when pushing webhooks to external endpoints to prevent SSRF and loops.
Source Context: Outgoing event notification
Evidence: An attacker configured a webhook receiver to infinitely redirect back to itself, exhausting worker thread capacity.
