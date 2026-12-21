# Candidate: BI Dashboard Caching Stale Extract Past SLA
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Serving cached analytics views without a visible last-refreshed badge hides failed overnight ETL loads and tricks stakeholders into reporting yesterday's numbers. Display exact data freshness timestamps in every header.
Source Context: Operational BI dashboard freshness visibility
Evidence: Morning ops meeting celebrates zero errors unaware the pipeline extract froze twelve hours prior.
