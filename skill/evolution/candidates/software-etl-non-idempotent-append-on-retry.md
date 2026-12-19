# Candidate: Non-Idempotent ETL Appends Duplicating Rows on Retry
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Writing ETL outputs with blind append operations without partition replacement or merge upserts duplicates records whenever a transient failure triggers a retry. Make every batch stage idempotent using partition overwrites or deterministic upsert keys.
Source Context: Batch data warehouse ingestion
Evidence: Downstream revenue tables double-count daily transactions after an orchestrator retries a partially completed task
