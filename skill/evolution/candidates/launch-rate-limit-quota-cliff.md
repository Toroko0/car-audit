# Candidate: Launch Day API and Email Quota Cliff

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Driving announcement-day traffic spikes against default vendor rate limits or daily email quotas triggers silent throttling and dropped onboarding flows right at peak demand. Audit every downstream quota ceiling and request temporary burst increases at least 10 days before launch.
Source Context: Cross-functional go-live readiness review comparing projected launch traffic against default external service limits
Evidence: Reliability engineering guidance recommends verifying capacity ceilings and quota headroom prior to planned traffic surges.
