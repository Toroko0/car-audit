# Candidate: Data Warehouse Schema Drift Column Drop
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Enforce strict schema evolution checks in ingestion pipelines to fail on unexpected schema drift rather than silently dropping newly added columns or corrupting types.
Source Context: Automated JSON-to-warehouse ETL loading service
Evidence: An upstream service renamed a JSON event field, causing the ETL loader to drop the field entirely for 3 weeks before reporting missing metrics in executive dashboards.
