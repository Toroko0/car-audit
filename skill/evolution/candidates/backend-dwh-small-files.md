# Candidate: The Small Files Problem
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Compact streaming data into large contiguous files (e.g., 100MB+ Parquet files) before loading into a data warehouse to prevent I/O and metadata overhead.
Source Context: S3 to Data Warehouse ingestion
Evidence: Querying the table took 2 hours because the warehouse had to read metadata for 5 million tiny 1KB JSON files.
