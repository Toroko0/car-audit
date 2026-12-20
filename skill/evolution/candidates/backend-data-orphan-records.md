# Candidate: Application Level Cascades
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Enforce foreign key constraints with ON DELETE CASCADE at the database level rather than relying entirely on application code.
Source Context: Data retention cleanup job
Evidence: A bug in the cleanup script deleted parent accounts but left millions of orphaned child records consuming disk space.
