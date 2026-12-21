# Candidate: Cursor Pagination Missing Unique Tiebreaker
Target: playbooks/technology/software/backend/api-caching-and-pagination.md
Rule: Sorting keyset cursors solely by a timestamp or score drops or repeats records when ties fall across page boundaries. Include a unique primary key as the final sort tiebreaker in both ORDER BY and cursor tokens.
Source Context: Backend list endpoint keyset pagination
Evidence: Clients miss items created within the same millisecond while paging through feeds.
