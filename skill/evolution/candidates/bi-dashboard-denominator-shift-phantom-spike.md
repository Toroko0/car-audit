# Candidate: BI Dashboard Denominator Shifts Create Phantom Conversion Spikes
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Changing tracking filters or bot-exclusion rules on a dashboard denominator without re-backfilling prior weeks causes apparent step-function conversion jumps that mislead leadership. Annotate metric-definition change dates directly on time-series charts and version dashboard queries alongside historical backfills.
Source Context: business intelligence reporting dashboards
Evidence: Filtering internal test traffic from session counts without backfilling prior periods created a fake single-week conversion surge.
