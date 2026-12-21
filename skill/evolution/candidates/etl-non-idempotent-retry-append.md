# Candidate: ETL Backfill Missing Idempotent Partition Write
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: When daily batch jobs append rows straight into target tables without replacing the target date partition, retries after mid-run failures double-count earlier batches; write atomically per partition or use upsert keys.
Source Context: Warehouse reporting job inflating daily totals following an automatic network retry
Evidence: Switching to partition overwrite made repeated backfills produce identical row counts.