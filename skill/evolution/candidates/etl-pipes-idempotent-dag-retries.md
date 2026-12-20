# Candidate: Etl Pipes Idempotent Dag Retries
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Ensure all orchestration tasks are strictly idempotent before configuring automatic retries.
Source Context: Apache Airflow data orchestration pipeline DAG
Evidence: Worker timeout caused automated retry to insert duplicate financial rows.
