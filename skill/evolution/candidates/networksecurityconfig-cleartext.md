# Candidate: NetworkSecurityConfig Cleartext
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Globally setting cleartextTrafficPermitted="true" in 
etwork_security_config.xml exposes all app traffic to man-in-the-middle attacks. Fix: Restrict cleartext traffic to specific debug domains <domain includeSubdomains="true">localhost</domain> and disable it for production.
Source Context: Configuring the app to allow HTTP connections to a local development server.
Evidence: Production build allows unencrypted HTTP requests, failing security compliance audits.
