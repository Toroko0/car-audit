# Candidate: Zip Slip Vulnerability
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Validate file paths inside extracted archives to ensure they do not contain ../ sequences that escape the target extraction directory.
Source Context: Archive extraction service
Evidence: An attacker uploaded a malicious zip that overwrote the server ssh keys via path traversal.
