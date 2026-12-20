# Candidate: ETL Pipeline Late-Arriving Data Drop
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Configure explicit event-time watermarks and grace periods in streaming data pipelines to correctly process late-arriving events rather than discarding out-of-order records.
Source Context: Streaming data ingestion and window aggregation pipeline
Evidence: Daily revenue analytics undercounted transactions because mobile app events delayed by offline network drops arrived after the strict processing window watermark closed.
