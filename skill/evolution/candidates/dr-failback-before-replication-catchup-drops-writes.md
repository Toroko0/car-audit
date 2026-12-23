# Candidate: Failing back to a recovered primary before replication catches up drops standby writes

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Switching traffic back to a restored primary region immediately after health checks pass discards transactions accepted by the standby during the outage window. Re-sync the recovered node as a replica first and verify zero replication lag before executing a planned reverse cutover.
Source Context: Multi-region production service executing failback after a regional outage
Evidence: PostgreSQL high availability documentation details that asynchronous standby promotion requires timeline synchronization and catch-up before rejoining an old primary.
