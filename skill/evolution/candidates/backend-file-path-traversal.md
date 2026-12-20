# Candidate: Path Traversal on Download
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never construct file paths directly from user input. Use hashes or UUIDs to map database records to local disk files.
Source Context: File download endpoint
Evidence: An attacker downloaded /etc/passwd by passing ../../../etc/passwd to the file_id parameter.
