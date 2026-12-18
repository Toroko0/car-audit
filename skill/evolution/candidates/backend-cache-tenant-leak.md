# Candidate: Cross Tenant Cache Collision
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Always prefix cache keys with the tenant ID or user ID in multi-tenant systems to prevent accidental cross-account data leakage.
Source Context: Multi tenant SaaS dashboard
Evidence: User A saw User B financial data because the cache key simply used the generic metric name.
