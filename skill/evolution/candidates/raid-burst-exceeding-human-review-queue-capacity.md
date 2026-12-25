# Candidate: Coordinated Raid Burst Overflowing Human Review Queue

Target: playbooks/operations-and-logistics/community-and-moderation/moderation-policies-and-escalation.md
Rule: When inbound report volume spikes past manual triage capacity during a coordinated raid, moderators fall behind and severe harassment stays visible for hours. Configure automatic rate-based slow mode and temporary new-account posting holds that trigger whenever queue depth crosses a predefined threshold.
Source Context: online community incident response scaling plan
Evidence: Service reliability queue-management principles show that unthrottled arrival spikes above service rate cause unbounded latency growth without admission control.
