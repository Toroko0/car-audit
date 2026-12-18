# Candidate: JA3 TLS Fingerprinting Block
Target: playbooks/technology/software/bots-and-automation.md
Rule: Making automated requests using standard HTTP libraries (like equests or xios) exposes a generic JA3 TLS fingerprint, resulting in immediate blocks from modern Web Application Firewalls (Cloudflare/Akamai). Fix: Use libraries that spoof the TLS handshake of modern browsers (e.g., curl-cffi) or route traffic through residential proxy networks.
Source Context: automating data extraction from a highly protected financial data aggregator.
Evidence: All HTTP requests return '403 Forbidden' or a CAPTCHA challenge despite using rotating proxies, because the TLS handshake advertises Python's generic urllib3.
