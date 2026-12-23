# Candidate: Default Alert Policy Lacking Secondary Escalation Tier

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Leaving a new alerting policy on a single-responder default silently drops critical pages whenever that engineer is unreachable or asleep, turning minor degradations into prolonged outages. Require a mandatory secondary escalation tier and automated timeout fallback on every production paging rule.
Source Context: Distributed engineering team onboarding a new service into round-the-clock on-call incident rotation.
Evidence: Site Reliability Engineering incident management guidance requires redundant escalation paths so unacknowledged pages always advance promptly.
