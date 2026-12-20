# Candidate: Missing Expiry Jitter
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Add random jitter (e.g., +/- 15%) to cache TTLs when bulk-loading data to prevent all keys from expiring and stampeding the database simultaneously.
Source Context: Daily catalog cache hydration
Evidence: Exactly 24 hours after the nightly sync, all 100,000 product caches expired at the exact same millisecond.
