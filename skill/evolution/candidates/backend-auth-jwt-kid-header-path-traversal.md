# Candidate: JWT Key ID kid Header Path Traversal Key Confusion

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Reading public key files using un-sanitized JWT kid header parameters allows attackers to execute path traversal attacks to sign tokens with public local file bytes. Sanitize kid parameters or use whitelist mapping.
Source Context: JWT signature verification middleware loading verification keys
Evidence: Crafting kid header as path traversal string allowed signature verification against known local file bytes.
