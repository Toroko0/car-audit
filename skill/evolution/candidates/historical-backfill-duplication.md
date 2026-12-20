# Candidate: Historical Backfill Duplication
Target: playbooks/technology/data-and-science/_index.md
Rule: Running a historical data backfill script using standard INSERT instead of INSERT OVERWRITE or MERGE causes aggregated metrics to double-count the backfilled days. Fix: Ensure all ETL and backfill pipelines are fully idempotent by overwriting specific date partitions.
Source Context: reloading missing analytics data from last week due to a tracking bug.
Evidence: The dashboard shows a massive 200% spike in daily active users for the backfilled days due to duplicate rows.
