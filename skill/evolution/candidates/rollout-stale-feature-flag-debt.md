# Candidate: Feature Rollout Flags Never Cleaned After Launch
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: When temporary rollout flags remain active long after reaching 100 percent, dead code branches obscure live behavior during incidents; pair every new flag with a removal ticket dated two weeks post-launch.
Source Context: Operational incident lengthened when responders toggled a retired flag that no longer matched production
Evidence: Scheduling automatic flag-expiry reminders reduced active toggle clutter and debugging confusion.