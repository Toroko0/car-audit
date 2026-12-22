# Candidate: Offset Pagination Skips or Duplicates Rows During Concurrent Writes
Target: playbooks/technology/software/backend/api-caching-and-pagination.md
Rule: Paginating mutable feeds with LIMIT and OFFSET causes clients to skip newly inserted items or revisit shifted rows whenever rows arrive between page requests. Use deterministic cursor-based keyset pagination anchored on a unique sortable tuple such as created_at and id.
Source Context: paginated backend list APIs
Evidence: High-write activity feeds using offset pagination regularly displayed duplicate cards across adjacent page fetches.
