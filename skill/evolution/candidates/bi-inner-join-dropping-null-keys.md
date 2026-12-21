# Candidate: BI Join Silently Dropping Rows With Null Keys
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Joining transaction facts to optional dimension tables via inner joins erases records carrying missing attribution tags from reported revenue. Use left joins with explicit unknown buckets and reconcile totals.
Source Context: Analytics warehouse SQL modeling review
Evidence: Dashboard gross revenue sits below bank settlements because untagged orders dropped on join.
