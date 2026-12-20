# Candidate: Missing GIN Index on JSON
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use GIN or GiST indexes when frequently querying deeply nested keys inside JSON/JSONB columns to avoid full table sequential scans.
Source Context: Dynamic metadata querying
Evidence: Filtering users by a specific attribute in a JSON metadata column took 15 seconds on a 5 million row table.
