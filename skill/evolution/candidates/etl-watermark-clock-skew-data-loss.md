# Candidate: ETL Watermark Clock Skew Data Loss
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Advancing incremental extract watermarks using the pipeline runner clock instead of committed source timestamps silently skips late-arriving records; query with a small lookback overlap window and deduplicate idempotently on primary key.
Source Context: Incremental warehouse ingestion batch job
Evidence: Transactions committed during an upstream replica lag missed the cutoff window and were permanently omitted from the daily mart table.
