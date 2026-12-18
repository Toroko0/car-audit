# Candidate: Array IDOR Vulnerability
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Validate ownership for every single ID when bulk processing an array of entity IDs, not just the first one.
Source Context: Bulk delete API endpoint
Evidence: An attacker deleted other users' documents by sending an array where the first ID belonged to them, but the rest did not.
