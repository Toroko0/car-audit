# Candidate: Airflow DAG Retries Duplicate Data
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Ensure all orchestration tasks are strictly idempotent prior to configuring automatic task retries to prevent duplicate data insertion during transient worker timeouts.
Source Context: Apache Airflow data orchestration pipeline DAG
Evidence: A worker timeout caused Airflow to automatically retry an ingestion task without deduplication, inserting duplicate financial ledger rows into the warehouse database.
