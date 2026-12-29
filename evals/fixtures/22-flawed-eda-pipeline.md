---
expected_pillar: technology
expected_leaf: technology/data-and-science/data-cleaning-and-eda.md
expected_file: pipelines/eda_clean_ingest.py
expected_blocker: true
expected_categories: [duplicate-event-id, zero-imputation, naive-timestamp, unit-mismatch]
---
# Draft: Mobile Checkout EDA & Data Cleaning Pipeline

## Ingestion & Deduplication
- Count raw beacon rows from mobile checkout retries without attaching unique event IDs or deduplicating inside warehouse views.
- Parse client timestamps as bare timezone-naive datetimes (`datetime.now()`) without normalizing to UTC before daily cohort bucketing.

## Imputation & Joins
- Replace all missing sensor and telemetry values with literal `fillna(0)` so collector outages blend into true zero readings.
- Join `duration` (milliseconds) from telemetry exports directly to `duration` (seconds) in legacy billing tables with no unit suffix or post-join range assertion.
