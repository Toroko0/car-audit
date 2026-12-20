# Candidate: Breaking Schema Evolution
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Use schema evolution features in modern data lakes (e.g., Delta Lake, Iceberg) or handle column defaults gracefully to prevent upstream additions from breaking downstream ETL.
Source Context: Parquet file generation
Evidence: The Spark job failed because a new, optional string column was added to the upstream database, causing a schema mismatch with historical Parquet files.
