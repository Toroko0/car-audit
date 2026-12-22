# Candidate: Hardcoded TLS Certificate Renewal Dates Without Alerts Cause Outages
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Issuing TLS certificates manually and dropping reminders in a personal calendar inevitably results in expired production endpoints when owners rotate off teams. Automate ACME certificate issuance and renewal with monitoring alerts firing at least thirty days ahead of expiry.
Source Context: production networking and TLS operations
Evidence: A lapsed manual renewal blocked browser and mobile API traffic simultaneously until emergency replacement certs were deployed.
