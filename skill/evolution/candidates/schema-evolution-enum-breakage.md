# Candidate: Schema Evolution Enum Breakage
Target: playbooks/technology/data-and-science/_index.md
Rule: Adding or renaming an Enum value in an upstream transactional database breaks downstream strictly-typed Parquet data pipelines. Fix: Use string types for categorical variables in data lake layers or enforce schema evolution validation at the ingestion boundary.
Source Context: updating order status codes in the main e-commerce database.
Evidence: The nightly ETL job fails with an Avro/Parquet schema mismatch error when encountering the new enum value.
