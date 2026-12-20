# Candidate: Disaster Recovery Restoration Drill Enforcement
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Untested disaster recovery backup restoration protocols lead to unrecoverable data corruption during outages; enforce automated quarterly restore drills.
Source Context: backend database backup storage archive without automated verification validation
Evidence: Production backup restore failed during crisis due to unvalidated incremental dependency corruption
