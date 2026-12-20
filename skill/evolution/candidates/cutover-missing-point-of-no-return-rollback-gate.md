# Candidate: System Cutover Plan Omits Point-of-No-Return Rollback Deadline
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Starting a production migration without an explicit rollback deadline and tested backout criteria leaves teams improvising forward fixes under escalating downtime once live writes diverge. Define exact abort thresholds, a firm rollback clock, and verified state reversal steps before cutover.
Source Context: Enterprise ERP or billing platform weekend migration cutover plan
Evidence: Unresolved validation errors drag past the maintenance window with no agreed rollback trigger, extending user downtime through Monday morning.
