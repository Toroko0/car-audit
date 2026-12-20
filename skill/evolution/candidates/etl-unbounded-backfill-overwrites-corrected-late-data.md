# Candidate: Unbounded ETL Backfill Overwrites Corrected Late-Arriving Records
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Running a historical ETL backfill using unconditional partition overwrite without checking revision timestamps silently reverts manually patched or late-arriving corrections. Merge backfills using monotonic version comparisons or write to an isolated staging table before promotion.
Source Context: Batch data warehouse pipeline supporting periodic historical backfills
Evidence: Reprocessing a prior month's raw logs replaces corrected billing adjustment rows with older unadjusted source snapshots.
