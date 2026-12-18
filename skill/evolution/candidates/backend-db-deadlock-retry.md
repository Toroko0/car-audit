# Candidate: Unhandled DB Deadlock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Catch serialization and deadlock exceptions and implement application-level retries with exponential backoff.
Source Context: Concurrent financial ledger updates
Evidence: Two simultaneous transactions updating the same accounts in reverse order caused a fatal deadlock.
