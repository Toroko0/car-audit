# Candidate: Non-Idempotent Airflow Task
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Design all data pipeline tasks to be strictly idempotent (e.g., using UPSERTs or partition overwrites) so they can be safely re-run after a failure.
Source Context: Airflow DAG execution
Evidence: Rerunning a failed DAG caused duplicate revenue records to be inserted into the data warehouse because it used simple INSERT statements.
