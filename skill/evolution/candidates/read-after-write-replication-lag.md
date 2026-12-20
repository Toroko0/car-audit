# Candidate: Read After Write Replication Lag
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Querying an asynchronously replicated database read-replica immediately after issuing a write to the primary leader returns stale data due to replication lag. Fix: Enforce 'read-your-own-writes' consistency by routing queries to the primary node for a short window (e.g., 5 seconds) after a user write.
Source Context: building a web application user profile editing screen connected to a read-replica pool.
Evidence: Users update their display name, click save, and immediately see their old display name rendered on the profile screen because the read hit an un-synced replica.
