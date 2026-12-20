# Candidate: SELECT FOR UPDATE Blocking
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use SELECT FOR UPDATE SKIP LOCKED for queue-like workloads to prevent workers from blocking each other on the same rows.
Source Context: Database-backed job queue
Evidence: Five workers sat idle waiting for a lock held by one worker, decimating queue throughput.
