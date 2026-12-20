# Candidate: Gap Lock Deadlock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Avoid inserting rows concurrently into the same index gap in InnoDB to prevent gap lock deadlocks.
Source Context: Concurrent user registrations
Evidence: Two transactions attempting to insert adjacent email addresses deadlocked due to secondary index gap locks.
