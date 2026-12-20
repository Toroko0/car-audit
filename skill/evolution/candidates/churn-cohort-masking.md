# Candidate: Churn Cohort Masking
Target: playbooks/business-and-finance/finance-and-economics/unit-economics-and-saas-metrics.md
Rule: Reporting top-line global churn rate during a period of hyper-growth mathematically dilutes and hides severe retention failures in older, mature user cohorts. Fix: Analyze and report churn using triangular cohort analysis (retention by sign-up month over time) to expose aging decay.
Source Context: analyzing user retention for a rapidly growing mobile game.
Evidence: Global churn is reported at a healthy 3%, but cohort analysis reveals that 80% of users who joined 6 months ago have abandoned the app.
