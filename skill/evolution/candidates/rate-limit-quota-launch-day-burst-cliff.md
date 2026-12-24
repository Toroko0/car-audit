# Candidate: Launch-Day Rate-Limit Quota Burst Cliff

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Launch-day signup bursts immediately exhaust default email, messaging, or upstream API quotas sized for steady-state baseline volume, silently dropping confirmations. Request written burst quota increases two weeks prior to launch and validate peak minute-level throughput in staging.
Source Context: Public product rollout triggering simultaneous user onboarding traffic
Evidence: Grounded in service-level objective and capacity headroom planning principles.
