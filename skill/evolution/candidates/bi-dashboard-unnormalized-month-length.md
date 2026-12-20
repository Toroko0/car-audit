# Candidate: BI Dashboards Mixing Calendar Months With Rolling Thirty-Day Windows
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Comparing a twenty-eight-day February or thirty-day month directly against a thirty-one-day month on raw count charts invents artificial dips and spikes that mislead executive reviews. Normalize time-series metrics to per-day rates or aligned equal-length rolling windows with explicit date labels.
Source Context: executive business intelligence dashboarding
Evidence: Month-over-month totals routinely drop in shorter calendar months even when daily run-rate performance remains unchanged.
