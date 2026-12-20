# Candidate: Path Traversal File Download Endpoint
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Always canonicalize and validate filename paths against an allowed storage directory before streaming files to prevent directory traversal exploits.
Source Context: Document export file download API endpoint
Evidence: An attacker supplied `../../../etc/passwd` in the file download parameter, allowing unauthorized reading of system configuration files through the export endpoint.
