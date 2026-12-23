# Candidate: Combining staged feature rollouts with simultaneous billing plan migrations

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Running a gradual feature flag rollout alongside an irreversible pricing or billing schema migration causes flagged-off users to be billed for unavailable features during rollback. Sequence billing changes behind a separate reversible gate after feature adoption stabilizes.
Source Context: Cross-functional product launch review coordinating release flags and billing updates
Evidence: Reliability engineering guidance recommends decoupling independent high-risk changes so rollbacks remain safe and atomic.
