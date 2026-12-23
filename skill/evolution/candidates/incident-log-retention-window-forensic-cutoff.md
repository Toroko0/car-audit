# Candidate: Short Log Retention Erasing Incident Timeline

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Discovering a multi-week silent degradation or intrusion after hot log retention expires destroys the earliest root-cause evidence needed for recovery. Tier security and audit logs into immutable cold storage exceeding expected mean time to detect.
Source Context: distributed infrastructure incident investigation pipeline
Evidence: NIST incident response guidance emphasizes preserving event logs long enough to reconstruct slow-moving incidents and verify full eradication.
