---
id: technology/software/data/data-pipelines-and-etl
pillar: technology
subdomain: software
tags: [etl, data-pipelines, airflow, dbt, data-quality]
file_types: ["*.py", "*.sql", "*.scala", "*.yaml", "*.yml"]
---
# Domain Playbook: Data Pipelines & ETL

*Covers: Batch/streaming ingestion, orchestration DAGs, incremental watermarks, late-arriving data, schema drift, and data quality gates.*

## Map
- **Pipeline stages**: Extract (CDC/API/files) -> Raw Landing (immutable bronze) -> Conformed/Cleaned (silver) -> Aggregated Marts (gold) -> Downstream Consumers.
- **Incremental strategy**: Cursor/watermark, partition overwrite (`MERGE`/`INSERT OVERWRITE`), or SCD Type 2 history tracking.
- **Late-arrival & lookback window**: Watermark lag allowance (e.g., reprocess last `3 days` of `event_time` partitions per daily run).
- **Quality & freshness SLAs**: Row-count anomaly bounds, null/uniqueness assertions, referential integrity, and max staleness threshold.
- **Reproducibility & backfill path**: Parameterized logical `execution_date` (never `NOW()`) enabling safe historical reruns.

## Simulate
- **Idempotent rerun trace**: Run yesterday's DAG twice consecutively with identical inputs; verify target table row counts, sums, and primary-key uniqueness are bit-for-bit identical (no `APPEND` duplicates).
- **Late-arriving event check**: Inject an event generated at `23:55 UTC` that lands in S3/Kafka at `02:15 UTC` next day; verify lookback window or watermark picks it up rather than silently dropping it forever.
- **Partition & cost explosion math**: Full-table scan of `5 TB` daily without partition pruning costs `~$25/query` (`$750/mo` per scheduled query); verify clustering/partition filter (`WHERE event_date = ...`) cuts scanned bytes by `>= 95%`.
- **Upstream schema drift test**: Upstream adds an unexpected column, drops a nullable field, or sends `"N/A"` in an integer column; verify quarantine/dead-letter routing instead of silent `NULL` coercion or pipeline crash.
- **Empty/truncated source file check**: Upstream delivers a `0-row` valid CSV (`200 OK`); verify data quality gate halts downstream `TRUNCATE + SWAP` so production dashboards aren't wiped empty.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Non-idempotent `INSERT INTO` | Failed DAG retried or manually backfilled | Silent 2x/3x inflation of revenue and usage metrics |
| Using wall-clock `NOW()` instead of `logical_date` | Backfilling 30 historical days | Every historical partition gets overwritten with today's data |
| Filtering on `ingested_at` without lookback | Delayed mobile/partner events arrive >1 day late | Permanent undercounting in historical daily cohorts |
| `SELECT *` into rigid downstream tables | Upstream API adds/reorders columns | Broken column mapping or silent type corruption |
| `TRUNCATE` before staging validates | Upstream feed fails or sends empty payload | Live warehouse table wiped to 0 rows; BI alerts fire |
| Silent `COALESCE`/`TRY_CAST` hiding errors | Dirty currency string cast to `NULL`/`0` | Financial metrics quietly understated with green DAG status |
| Unbounded `CROSS JOIN` / fan-out join | Duplicate key in dimension table | Row explosion (`1M -> 10B rows`), warehouse OOM and huge bill |

## Edge Cases
- **SCD Type 2 overlapping validity windows**: Simultaneous updates for the same business key create two `is_current = true` rows; enforce window deduplication (`QUALIFY ROW_NUMBER() = 1`).
- **DST & timezone boundary in daily rollups**: Grouping by local midnight creates a 23-hour day and a 25-hour day twice a year; store UTC and convert only at semantic/BI view layer with explicit TZ.
- **API pagination cursor expiry mid-extract**: Long extracts (`> 2h`) hit expired OAuth or cursor tokens; persist checkpoint page/cursor state per chunk.
- **Small-files problem in object storage**: Streaming writers flushing every 5s create millions of 2 KB Parquet files, slowing queries 50x; add periodic compaction.
- **PII leakage into analytics marts**: Raw JSON payloads copied into wide `silver/gold` tables expose emails/tokens to broad BI roles; mask/tokenize at bronze->silver boundary.

## Personas
- **Double-Backfill Operator**: Re-runs last week's failed pipeline 3 times in a row and expects zero duplicate revenue rows.
- **48-Hour Offline Partner**: Uploads Friday's transactions on Sunday night after Saturday's daily rollup already closed.
- **0-Byte Upstream Feed**: Returns HTTP `200 OK` with headers only during a vendor maintenance window.
- **Dirty String Column**: Injects `"unknown"` and UTF-8 BOM characters into a numeric `amount_cents` CSV field.

## Line-Level & Implementation Checks
- **Logical-date parameterization**: Verify SQL/Python ETL tasks filter on `{{ ds }}` / `logical_date` (with lookback window) rather than `NOW()` / `CURRENT_DATE()`, ensuring deterministic backfills.
- **Idempotent `MERGE` / partition overwrite**: Confirm target writes use `MERGE INTO` / `INSERT OVERWRITE` or `DELETE + INSERT` inside one transaction rather than bare `INSERT INTO`.
- **Staging gate before swap**: Check pipelines validate non-zero row count, primary-key uniqueness, and schema match on a staging table *before* swapping or truncating production tables.
- **Explicit column lists & safe casting**: Flag `SELECT *` into typed targets and unmonitored `TRY_CAST` that silently turns malformed numbers into `NULL` without dead-lettering.

## Verification Commands
- `sqlfluff lint models/ pipelines/` — validates SQL syntax, explicit column selection, and dialect hygiene.
- `dbt test` / `pytest -q tests/etl/` — runs uniqueness, non-null, idempotent-rerun, and schema-drift tests.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Executing individual `INSERT` statements inside a loop for 100k+ ETL rows incurs per-row network round-trips and WAL fsync overhead, slowing loads by 50-100x. Use `COPY` or multi-row batched inserts inside a single transaction.
- Python `json.dumps()` defaults to `allow_nan=True`, emitting `NaN` and `Infinity` which are invalid in RFC 8259 JSON and rejected by PostgreSQL `jsonb`. Pass `allow_nan=False` and normalize non-finite floats before serialization.
- Retrying a failed batch ETL load with `INSERT INTO` instead of `MERGE` / `UPSERT` or partition-replace (`DELETE` + `INSERT` in one transaction) duplicates rows from partially succeeded chunks. Make every ETL load idempotent by partition or primary key.
- Advancing incremental extract watermarks using the pipeline runner clock instead of committed source timestamps silently skips late-arriving records; query with a small lookback overlap window and deduplicate idempotently on primary key.
- ETL data pipeline schema drift without validation halts downstream analytics; enforce strict schema contract validation at ingestion.
- Processing long-running batch iterations inside Kafka message listeners without calling poll continuously triggers consumer group rebalances. Tune max.poll.interval.ms or offload batch processing to async thread pools.
- **Silent String Truncation**: Enable strict SQL modes to fail fast on data truncation rather than silently inserting partial strings.
- Coerce all datetime fields to UTC at the ingestion boundary before writing to the data warehouse.
- Write batch ETL outputs to a temporary staging prefix or table and promote via an atomic rename or partition swap only after validation passes, because writing directly to live partitions exposes downstream consumers to partial or corrupt data on mid-job failure.
- **The Small Files Problem**: Compact streaming data into large contiguous files (e.g., 100MB+ Parquet files) before loading into a data warehouse to prevent I/O and metadata overhead.
- Enforce strict schema evolution checks in ingestion pipelines to fail on unexpected schema drift rather than silently dropping newly added columns or corrupting types.
- Sanitize 4-byte unicode characters (like emojis) if the target database encoding only supports 3-byte characters (e.g., legacy utf8).
