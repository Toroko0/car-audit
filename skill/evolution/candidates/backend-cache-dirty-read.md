# Candidate: Dirty Reads on Eviction
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Configure application logic to treat a missing cache key as a MISS, not an authoritative NULL, to prevent falsely overwriting the database.
Source Context: Write-through caching layer
Evidence: The cache evicted a key due to memory pressure, and the application mistakenly interpreted this as the record being deleted, cascading the delete to the DB.
