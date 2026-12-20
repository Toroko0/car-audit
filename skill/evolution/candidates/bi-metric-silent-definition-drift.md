# Candidate: BI Dashboard Metrics With Silent Schema Backfill Drift
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Altering upstream SQL metric definitions in place without versioning historical snapshots causes past quarter totals on executive dashboards to change retroactively without explanation. Version metric definitions in semantic layers and annotate chart timelines whenever calculation logic shifts.
Source Context: analytics semantic layer governance
Evidence: Stakeholders lose confidence in BI reporting when prior-month KPIs shift silently after unannounced definition edits.
