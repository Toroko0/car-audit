# Candidate: DNS Cutover Forgetting Pre-Migration TTL Lowering
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Updating DNS A or CNAME records directly while long legacy TTLs remain active traps caching resolvers on retired hosts for hours after cutover. Lower TTL ahead of the window and restore it after stabilization.
Source Context: Domain and infrastructure DNS cutover runbook
Evidence: Half of global clients continue hitting the decommissioned endpoint long after records switched.
