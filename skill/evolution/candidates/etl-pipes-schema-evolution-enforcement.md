# Candidate: Etl Pipes Schema Evolution Enforcement
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Enforce strict schema evolution checks in ingestion pipelines to fail on unexpected drift.
Source Context: Automated JSON-to-warehouse ETL loading service
Evidence: Upstream field rename caused ETL loader to drop column silently for weeks.
