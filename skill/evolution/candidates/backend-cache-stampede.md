# Candidate: Cache Stampede on Expiry
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Implement probabilistic early expiration or mutex locks to prevent cache stampedes when hot keys expire.
Source Context: High-traffic homepage data caching
Evidence: When the homepage cache expired, 500 concurrent requests hit the database, causing an outage.
