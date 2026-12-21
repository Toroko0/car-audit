# Candidate: Rollout Plan Lacking Tested Rollback Trigger
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: When staged rollouts omit explicit abort thresholds, teams debate whether anomalies are transient while customer impact expands; define objective error or delay limits that trigger immediate rollback before launch.
Source Context: Gradual fulfillment workflow rollout showing rising manual exceptions at 25 percent traffic
Evidence: Pre-set abort thresholds stopped the rollout within ten minutes before wider queues backed up.