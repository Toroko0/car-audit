# Candidate: DB Connection Leak on Error
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Always use context managers or finally blocks for DB connections to prevent pool starvation during error bursts.
Source Context: Database connection pool
Evidence: A burst of validation errors caused unhandled exceptions, leaking connections until the pool exhausted.
