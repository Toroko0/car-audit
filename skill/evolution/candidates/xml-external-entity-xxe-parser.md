# Candidate: XML External Entity XXE Parser
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Explicitly disable Document Type Definition (DTD) parsing and external entity resolution on all XML document parsers to prevent XML External Entity (XXE) local file read vulnerabilities.
Source Context: Enterprise SOAP and XML API integration endpoint
Evidence: An attacker submitted a crafted XML payload containing an external entity reference (`<!ENTITY xxe SYSTEM "file:///etc/passwd">`), which the server parser resolved and reflected in the error output.