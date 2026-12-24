# Candidate: On-Call Escalation DST Transition Gap

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Defining on-call handoff schedules in local wall-clock time skips or duplicates paging windows during daylight saving transitions, creating brief unowned incident gaps. Store all rotation handoff timestamps in UTC and audit schedule continuity across seasonal transition dates.
Source Context: Distributed engineering team managing twenty-four-hour incident paging rotations
Evidence: Grounded in risk-management and operational continuity controls for incident response.
