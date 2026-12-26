# Candidate: Duplicate Event IDs Skewing Funnel Counts
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: When mobile or web clients retry analytics beacons on flaky networks, counting raw rows overstates funnel completions; attach unique event IDs at emission and deduplicate inside warehouse ingestion views.
Source Context: Mobile checkout funnel reporting more payment clicks than unique active sessions
Evidence: Deduplicating by unique event ID restored accurate step-by-step conversion percentages.
