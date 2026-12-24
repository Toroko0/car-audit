# Candidate: Failover Health Checks Defaulting to Shallow Liveness Endpoints

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: When DNS or load-balancer failover checks default to a shallow static endpoint, broken database connections or dead dependencies still return healthy status and block automatic traffic drain. Wire readiness probes to critical dependency reachability with bounded timeouts and test failover under injected failure.
Source Context: Platform reliability team configuring automated multi-zone traffic failover
Evidence: Reliability engineering guidance distinguishes surface liveness responses from true service-level availability during outages
