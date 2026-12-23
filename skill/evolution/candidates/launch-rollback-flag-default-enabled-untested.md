# Candidate: Feature Rollback Toggle Defaulting Enabled Without Test

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Shipping a major milestone with a feature flag defaulted to enabled and no tested kill-switch path forces a full deployment revert when a launch regression appears. Default high-risk flags off in production until explicit canary approval and rehearse disabling the flag before go-live.
Source Context: Production release checklist managing staged feature rollout flags
Evidence: Site reliability engineering guidance recommends progressive canary releases with verified rollback procedures prior to full launch.
