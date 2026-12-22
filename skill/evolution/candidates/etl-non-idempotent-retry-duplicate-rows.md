# Candidate: Non-Idempotent ETL Retries Duplicate Downstream Warehouse Rows
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Appending raw extracted batches directly into analytics tables on every scheduled job run duplicates records whenever a transient network failure triggers an automatic retry. Write loads using deterministic partition overwrites or merge upserts keyed on immutable natural or event IDs.
Source Context: batch data warehouse ETL pipeline
Evidence: Retrying a timed-out nightly load doubled revenue totals for that partition because the destination sink lacked deduplicating upsert keys.
