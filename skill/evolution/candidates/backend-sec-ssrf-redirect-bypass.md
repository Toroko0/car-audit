# Candidate: SSRF via HTTP Redirect
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Disable following HTTP redirects entirely on outbound fetches, or re-validate the redirected URL against the SSRF IP blocklist before following it.
Source Context: Image downloading utility
Evidence: The URL validator blocked internal IPs, but the attacker provided an external URL that simply returned a 302 redirect to a local internal loopback address.
