# Candidate: Late Arriving Data Omission
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Implement watermark windows or explicit reprocessing triggers for streaming data pipelines to correctly handle events that arrive days late.
Source Context: Daily analytics aggregation
Evidence: Mobile offline events synced two days later were permanently ignored because the pipeline only queried data partitioned by the current server day.
