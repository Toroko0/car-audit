# Candidate: Audit Logs Lacking Immutable Retention
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: When administrative audit logs live in the same writable database as application data, compromised roles can erase their own trail; stream security logs to an append-only archive with restricted deletion access.
Source Context: Annual audit readiness assessment identifying mutable log storage on core infrastructure
Evidence: Exporting logs to an isolated write-once bucket satisfied tamper-evidence controls immediately.