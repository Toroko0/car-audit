# Candidate: Null Coalescing Analytics Crash
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Apply COALESCE or default values during data extraction to handle unexpected nulls gracefully in downstream consumers.
Source Context: Analytics export job
Evidence: A newly added optional column returned nulls, which crashed a strict downstream aggregation script.
