# Candidate: Probabilistic Early Expiration
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use Probabilistic Early Expiration (XFetch algorithm) to proactively rebuild hot cache keys in the background before they actually expire.
Source Context: High-traffic homepage caching
Evidence: The moment the homepage cache expired, 5,000 concurrent requests slammed the database, causing a 30-second outage.
