# Candidate: Offset Pagination Skipping or Duplicating Live Records
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: When a list API uses SQL OFFSET/LIMIT over a table receiving concurrent inserts or deletes, pages silently skip or duplicate items; use keyset cursor pagination over an indexed monotonic column.
Source Context: Backend API pagination audit
Evidence: Concurrent writes caused duplicate rows across consecutive page fetches under offset pagination.
