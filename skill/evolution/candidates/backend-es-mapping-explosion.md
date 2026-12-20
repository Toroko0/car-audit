# Candidate: Mapping Explosion
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Disable dynamic mapping for arbitrary JSON payloads to prevent Elasticsearch clusters from crashing due to mapping explosions.
Source Context: Log aggregation cluster
Evidence: User-submitted JSON logs generated 100,000 unique fields, exhausting the cluster heap.
