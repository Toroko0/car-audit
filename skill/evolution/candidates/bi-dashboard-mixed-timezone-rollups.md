# Candidate: BI Dashboards Mixing Timezones Shift Daily Rollup Totals
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Standardize all event ingestion timestamps in UTC and declare an explicit reporting timezone on every dashboard header and SQL date-trunc query. Mixing browser-local and server-UTC dates shifts midnight transactions across adjacent days and breaks reconciliation with finance ledgers.
Source Context: Analytics dashboard reconciling daily revenue totals against payment processor settlements
Evidence: Daily counts drifted consistently around midnight windows across regional cohorts; normalizing query truncations to one documented UTC reporting boundary eliminated reconciliation mismatches.
