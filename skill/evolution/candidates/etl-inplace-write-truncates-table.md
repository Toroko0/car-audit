# Candidate: Data Pipelines Overwrite Partitioned Exports Without Atomic Swap
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Write batch ETL outputs to a temporary staging path and perform an atomic rename or partition swap only after row-count and schema checks pass. Partial writes exposed mid-job leave downstream dashboards reading truncated tables.
Source Context: Nightly analytics pipeline overwriting yesterday's destination partition directly in place
Evidence: An upstream timeout left empty dashboard charts all morning; switching to staging-write plus atomic swap kept tables consistent on failure.
