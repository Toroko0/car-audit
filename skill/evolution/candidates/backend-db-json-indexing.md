# Candidate: Unindexed JSON Queries
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Avoid filtering by deeply nested JSON arrays dynamically unless supported by specialized indexes (like GIN), as they force full sequential table scans.
Source Context: Product catalog filtering
Evidence: A query looking for a specific attribute inside a JSON array took 45 seconds to scan 10 million products.
