# Candidate: ETL Job Missing Idempotent Partition Overwrite
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Appending batch pipeline rows straight into warehouse tables duplicates metrics whenever retries or backfills re-run the same window. Use atomic partition overwrite or merge keys for idempotent loads.
Source Context: Scheduled daily data ETL pipeline
Evidence: Revenue dashboard doubles Tuesday totals after a transient worker retry re-ran the load.
