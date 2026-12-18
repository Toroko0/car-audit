# Candidate: Hash Key Collision
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Separate cache namespaces explicitly using prefixes (e.g., `user:123` vs `org:123`) to prevent accidental key collisions across different entity types.
Source Context: Key-value storage patterns
Evidence: Updating an organization with ID 5 accidentally overwrote the cache for the user with ID 5, causing unauthorized data access.
