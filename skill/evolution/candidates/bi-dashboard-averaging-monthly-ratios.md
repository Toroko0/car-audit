# Candidate: BI Dashboard Percentage Mixing Changing Denominators
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Taking an unweighted average of daily or monthly percentages skews quarterly KPIs whenever traffic volume shifts across periods. Sum numerators and denominators separately before dividing.
Source Context: Business intelligence KPI aggregation layer
Evidence: Reported quarterly conversion differs sharply from true total conversions divided by total visits.
