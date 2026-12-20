# Candidate: Full JSON Blob Updates
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use precise JSON manipulation functions (like jsonb_set in PostgreSQL) to update specific keys, rather than pulling, modifying, and rewriting the entire 5MB blob.
Source Context: Updating user metadata
Evidence: Concurrent requests trying to increment a counter in a JSON column overwrote each other because the entire JSON object was replaced.
