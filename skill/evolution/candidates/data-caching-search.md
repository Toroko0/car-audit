# Candidate: Cache TTL Invalidation Enforcement
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Stale cache entries without time-to-live expiration cause data inconsistency; require explicit TTL invalidation hooks on write mutations.
Source Context: distributed in-memory cache layer serving frequently accessed database entities
Evidence: User profile updates remained invisible due to missing cache invalidation hooks on database writes
