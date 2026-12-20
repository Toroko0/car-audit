# Candidate: Read-Replica Write Delay
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Configure connection routers to pin a user's session to the primary database for a short window (e.g., 5 seconds) immediately after they perform a write to mask replication lag.
Source Context: Read-write database routing
Evidence: Users immediately refreshed after updating their profile and saw their old name because the request hit a read replica that was 500ms behind.
