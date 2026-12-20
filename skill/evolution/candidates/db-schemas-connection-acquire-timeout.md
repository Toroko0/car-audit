# Candidate: Db Schemas Connection Acquire Timeout
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Configure explicit connection acquisition timeouts on connection pools to prevent resource locking.
Source Context: Application backend database pool manager
Evidence: Slow external query leaked pool connections until maximum pool size was exhausted.
