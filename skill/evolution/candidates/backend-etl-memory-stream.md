# Candidate: ETL Memory Exhaustion
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Stream database cursor results chunk-by-chunk in ETL scripts rather than loading entire tables into RAM.
Source Context: Data warehouse extraction script
Evidence: The script crashed with an OOM killer when attempting to process a 5GB table.
