# Candidate: Net Dns Tls Cname Takeover Prune
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Promptly prune dangling CNAME records pointing to decommissioned third-party cloud resources.
Source Context: DNS zone file management records
Evidence: Attacker registered abandoned cloud bucket linked by forgotten CNAME record.
