# Candidate: BI Dashboard Mixing UTC and Local Day Boundaries
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Joining UTC event timestamps directly against local-timezone billing dates splits single-day activity across adjacent rows and breaks daily reconciliation. Standardize one reporting timezone inside the semantic layer.
Source Context: Executive analytics dashboard daily metrics
Evidence: Daily active orders differ from finance settlement totals by late-evening shift volume.
