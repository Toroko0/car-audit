# Candidate: BCP Recovery Drill Paper-Only Untested
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: Leaving disaster-recovery runbooks untested on paper hides expired credentials, missing permissions, and broken backup scripts until an actual outage strikes; run one scheduled live tabletop or failover drill each year.
Source Context: Annual business continuity planning audit
Evidence: A tabletop simulation exposed revoked IAM keys inside the emergency failover script that would have blocked recovery.
