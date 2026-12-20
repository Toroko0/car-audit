# Candidate: Cache Search Mapping Schema Enforcement
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Enforce explicit index mapping schemas rather than dynamic detection to prevent type conflicts.
Source Context: Search indexing pipeline configuration
Evidence: Script indexed string into integer field breaking downstream aggregations.
