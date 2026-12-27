# Candidate: JA3 TLS Fingerprinting Block
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Making automated requests using standard HTTP libraries (like 
Source Context: automating data extraction from a highly protected financial data aggregator.
Evidence: All HTTP requests return '403 Forbidden' or a CAPTCHA challenge despite using rotating proxies, because the TLS handshake advertises Python's generic urllib3.
