# Candidate: Cursor Pagination Data Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Encrypt or securely sign pagination cursors to prevent clients from reverse-engineering internal database auto-increment IDs.
Source Context: Public data list endpoint
Evidence: A competitor scraped the entire userbase by decoding base64 cursors and incrementing the integer.
