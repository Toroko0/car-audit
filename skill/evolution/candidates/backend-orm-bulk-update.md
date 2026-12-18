# Candidate: Missing Bulk Updates
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use native bulk_update or batch insert methods instead of looping over ORM models to save them individually.
Source Context: Data synchronization script
Evidence: Syncing 5,000 records took 45 seconds because the ORM issued 5,000 individual UPDATE statements sequentially.
