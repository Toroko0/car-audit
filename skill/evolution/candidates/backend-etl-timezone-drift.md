# Candidate: Mixed Timezone Aggregations
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Coerce all datetime fields to UTC at the ingestion boundary before writing to the data warehouse.
Source Context: Daily active user metric aggregation
Evidence: Events from different servers were mixed in local time, skewing daily analytics.
