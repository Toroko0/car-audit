# Candidate: TLS Certificate Manual Renewal Outage
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Automate TLS certificate renewal and deployment using ACME protocol clients rather than relying on manual calendar reminders to prevent expired certificate outages.
Source Context: Web server reverse proxy security configuration
Evidence: Production customer traffic dropped to zero because the wildcard security certificate expired during the weekend while the manual renewal ticket was overlooked in an inbox.
