# Candidate: Write Skew Anomaly
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use Serializable isolation level or explicit SELECT FOR UPDATE locks to prevent write skew anomalies in concurrent transactions.
Source Context: On-call scheduling system
Evidence: Two doctors concurrently took the last shift, resulting in zero doctors on call due to a write skew under Repeatable Read.
