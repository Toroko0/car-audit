# Candidate: Elasticsearch Mapping Type Drift
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Enforce explicit index mapping schemas rather than relying on automatic dynamic field type detection to prevent silent type conflicts and search query failures.
Source Context: Elasticsearch full-text search indexing pipeline
Evidence: Ingestion failed silently when an automated script indexed a string into a field that was previously dynamically mapped as an integer, breaking downstream search aggregations.
