# Candidate: Disaster Recovery Backup Restore Drill
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Conduct automated monthly disaster recovery restore drills into isolated staging environments to verify database snapshot integrity and validate actual recovery time objectives.
Source Context: Enterprise disaster recovery compliance and backup policy
Evidence: During a real ransomware outage, the primary database backup restore failed because snapshot incremental keys were corrupted, a flaw that would have been caught by routine restore drills.
