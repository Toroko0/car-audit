# Candidate: Silent Unit Mismatch Across Joined Datasets
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: When merging external tables with ambiguous numeric column names like duration or amount, mismatched units produce plausible but wrong totals; append explicit unit suffixes and assert range bounds after joins.
Source Context: Analytics merge combining telemetry export logs with legacy billing records
Evidence: Aggregated durations drifted by three orders of magnitude until columns were normalized to milliseconds.
