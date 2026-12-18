# Candidate: Insecure YAML Deserialization
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Always use safe parsing functions (e.g., yaml.safe_load in Python) when deserializing YAML from untrusted sources to prevent remote code execution.
Source Context: CI/CD pipeline configuration parser
Evidence: An attacker gained shell access by submitting a YAML payload containing Python constructor tags that executed system commands.
