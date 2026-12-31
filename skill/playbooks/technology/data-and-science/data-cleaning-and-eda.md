---
id: technology/data-and-science/data-cleaning-and-eda
pillar: technology
subdomain: data-and-science
tags: [eda, data-cleaning, deduplication, missing-values, unit-normalization]
file_types: ["*.py", "*.sql", "*.ipynb", "*.csv", "*.parquet", "*eda*", "*clean*", "*ingest*"]
---

# Domain Playbook: Data Cleaning & Exploratory Data Analysis (EDA)

*Covers: Pre-modeling and pre-reporting data quality audits, event-ID deduplication, null/missingness semantics vs. sentinel zeros, timezone-naive timestamp normalization, unit/currency reconciliation across joins, outlier and distribution skew profiling, schema drift checks, and row-count/conservation assertions.*

## Map
- **Scope Boundary**: Exploratory profiling and dataset hygiene prior to BI reporting, experimentation, or ML training—distinct from dashboard presentation (`analytics-and-bi-dashboards.md`), model training leakage (`ml-training-and-feature-stores.md`), and hypothesis testing (`ab-testing-and-experimentation.md`).
- **Grain & Identity Integrity**: Primary-key uniqueness, duplicate event IDs from client retries, CDC replay duplication, and before/after join row-count conservation.
- **Temporal & Timezone Hygiene**: Naive vs. offset-aware timestamps, UTC normalization at ingestion, DST fold/gap duplicates, clock skew from mobile devices, and late-arriving backfill partitions.
- **Missingness & Sentinel Semantics**: True `NULL` vs. literal `0`, empty string, `-1`, `9999`, or `"N/A"`; MNAR/MAR/MCAR patterns; companion missingness indicator flags before imputation.
- **Units, Currency & Distribution Shape**: Explicit unit suffixes (`_ms`, `_s`, `_usd`, `_cents`), mixed locales (comma decimals), encoding artifacts, heavy skew/bimodality, and median/IQR/percentile summaries alongside means.

## Simulate
1. **Retry-Storm Duplicate Event Inflation**:
   - Mobile or web clients retry analytics beacons on flaky networks without server-side deduplication. Counting raw rows reports more checkout completions than unique active sessions and inflates conversion rates.
2. **Zero-Imputed Sensor or Collector Outage**:
   - Downstream ETL converts `NULL` values to literal `0` before aggregation. During a brief collector outage, weekly averages plunge and trend charts cannot separate real zero activity from missing data.
3. **Timezone-Naive Daily Cohort Misalignment**:
   - Ingestion stores bare local timestamps with no offset. Daylight-saving transitions and international users spill events across midnight boundaries, creating phantom weekend dips in cohort retention.
4. **Silent Unit Mismatch Across Joined Tables**:
   - Join a telemetry export containing `duration` (milliseconds) against a legacy billing table containing `duration` (seconds) or currency amounts in cents vs. dollars. Totals look plausible yet drift by orders of magnitude.

## Line-Level & Implementation Checks
- **Idempotent Ingestion & Event-ID Dedup**: Verify raw beacon/CDC tables carry a client-generated unique event ID and downstream views deduplicate deterministically (`QUALIFY ROW_NUMBER() ... = 1` or `DISTINCT ON`).
- **Explicit Null & Sentinel Profiling**: Audit numeric and string columns for hidden sentinel codes (`0`, `-1`, `9999`, `""`, `"null"`) and verify missingness is preserved as `NULL` with optional indicator flags prior to modeling or KPI math.
- **UTC Timestamp Normalization**: Confirm every timestamp column stores explicit timezone (`TIMESTAMPTZ` / ISO-8601 UTC) at ingestion and converts to viewer timezone strictly at the presentation layer.
- **Unit Suffixes & Range Assertions**: Check joined numeric columns carry explicit unit/currency suffixes and automated post-join assertions verify expected min/max bounds and row-count deltas.

## Verification Commands
```bash
# Scan EDA/ETL scripts for risky literal zero fills, naive datetime parsing, or missing dedup hints
rg -ni "(fillna\(0\)|coalesce\([^)]*,\s*0\)|strptime\(|datetime\.now\(\)|drop_duplicates\s*=\s*False)" *eda* *clean* *ingest* *.py *.sql *.ipynb 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Counting raw retried events** | No dedup on unique event ID | Funnel completions and click totals inflate above true user counts |
| **Zero-imputing missing values** | `fillna(0)` / `COALESCE(x, 0)` on telemetry | Collector outages look like genuine zero readings and skew averages |
| **Timezone-naive timestamps** | Bare local timestamps stored without offset | DST shifts and multi-region cohorts distort daily buckets |
| **Ambiguous numeric column names** | Joining `duration` or `amount` without unit suffix | Silent 60x / 100x / 1000x magnitude drift after merges |
| **Mean-only skew summaries** | Reporting arithmetic mean on heavy-tailed metrics | Two extreme outliers dominate conclusions while median sits flat |
| **Unchecked join row-count fan-out** | Left-joining non-unique dimension tables | Aggregated sums silently multiply without raising SQL errors |

## Edge Cases
- **Locale-Dependent Decimal & Date Parsing**: CSV exports from mixed regions silently swap `01/02/2026` (Jan 2 vs. Feb 1) or treat `"1,234"` as `1.234` unless explicit `locale`, ISO date format, and schema types are pinned on load.
- **Encoding & Invisible Unicode Join Failures**: Leading/trailing whitespace, NBSP (`\u00a0`), or mixed UTF-8 normalization (NFC vs. NFD) causes exact-match string joins to drop valid keys silently with zero errors.
- **Truncated / Sampled Export Treated as Full Population**: API pagination caps (e.g., 1,000 or 10,000 rows) or silent `LIMIT` clauses return tidy CSVs that undercount totals without any warning banner.
- **Silent Type Coercion Overflow or Float Rounding**: Parsing 64-bit IDs through Excel or IEEE-754 floats rounds the trailing digits, merging distinct user/order IDs into accidental collisions.

## Personas
- **Data Analyst / Analytics Engineer**: Needs deduplicated event grains, UTC-normalized timestamps, unit-safe column names, and automated row-count/range checks before publishing numbers.
- **Data Scientist / ML Engineer**: Needs honest missingness semantics, outlier/skew diagnostics, and exact string/ID preservation before feature engineering or train/test splitting.
- **Stakeholder / Product Lead**: Needs trustworthy cohort trends and headline summaries that report median/percentiles alongside means rather than artifact-driven spikes.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When mobile or web clients retry analytics beacons on flaky networks, counting raw rows overstates funnel completions; attach unique event IDs at emission and deduplicate inside warehouse ingestion views.
- When analytics tables store bare timestamps without timezone offsets, daylight-saving shifts and regional clients misalign daily buckets; normalize all ingestion timestamps to UTC and convert only at display time.
- When replacing missing observations with literal zero, dashboards cannot distinguish failed probes from true zero readings; preserve null explicitly or add a companion missing-indicator flag before aggregation.
- When merging external tables with ambiguous numeric column names like duration or amount, mismatched units produce plausible but wrong totals; append explicit unit suffixes and assert range bounds after joins.
- When 64-bit integer user or order IDs pass through spreadsheet software or IEEE-754 float parsers, trailing digits round silently and collide distinct records; ingest identifiers explicitly as strings and assert pre/post distinct-count parity.
- When API pagination caps or silent `LIMIT` clauses truncate exported datasets with no warning header, analysts treat partial snapshots as full populations and undercount totals; record total-available counts alongside row counts and fail ingestion when pages end unexpectedly short.
