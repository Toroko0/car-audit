# Candidate: DNS Rebinding TOCTOU Bypassing SSRF URL Checks
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Resolving a webhook hostname to check for private IPs and then passing the hostname string to an HTTP client enables DNS-rebinding SSRF attacks. Resolve the IP once, block private CIDR ranges, and connect directly to the validated IP.
Source Context: Outbound webhook SSRF protection
Evidence: Attackers return a public IP during validation and a link-local metadata IP on the second DNS lookup
