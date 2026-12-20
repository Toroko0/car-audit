# Candidate: XML External Entity (XXE)
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Disable external entity resolution (e.g., DTDs) in all XML parsers to prevent attackers from reading arbitrary local files or SSRF.
Source Context: SOAP API endpoint parsing XML
Evidence: An attacker uploaded a payload containing `<!ENTITY xxe SYSTEM "file:///etc/passwd">`, successfully exfiltrating the server password file.
