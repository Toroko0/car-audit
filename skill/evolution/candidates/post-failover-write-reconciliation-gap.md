# Candidate: Immediate failback drops writes accepted on the standby region during recovery

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: When an incident team switches traffic back to the primary region before replaying and reconciling all writes committed to the standby cluster, recent user transactions vanish silently. Freeze failback until delta replication reaches zero lag, verify checksum parity, and document a clear abort threshold.
Source Context: Multi-region service executing a disaster recovery failback after a primary outage
Evidence: Site reliability practices advise validating full state convergence and error-budget stability before reversing a disaster recovery failover.
