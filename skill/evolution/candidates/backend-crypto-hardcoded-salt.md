# Candidate: Static Hardcoded Password Salt
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Generate a unique, random salt for every individual user password hash rather than relying on a global static pepper or salt.
Source Context: Legacy authentication module
Evidence: A rainbow table easily cracked thousands of passwords because they all shared the exact same static salt.
