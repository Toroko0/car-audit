---
id: technology/data-and-science/analytics-and-bi-dashboards
pillar: technology
subdomain: data-and-science
tags: [analytics, bi-dashboards, sql, metrics, data-quality]
file_types: ["*.sql", "*.dbt", "*.lkml", "*.yml", "*.yaml", "*.py"]
---
# Domain Playbook: Analytics and BI Dashboards

*Covers: Metric governance, SQL join cardinality, timezone/grain alignment, late-arriving data, and executive decision clarity.*

## Map
- **Decision & Action Mapping**: Link every chart/KPI to a concrete owner, threshold, and action ("if X drops below Y, do Z").
- **Semantic Metric Layer**: Inspect numerator, denominator, inclusion/exclusion filters (bots, refunds, test accounts), and canonical source tables.
- **Join & Grain Integrity**: Trace table primary keys and join types (`1:1`, `1:N`, `M:N`) across fact and dimension tables.
- **Time Window & Freshness Contract**: Check event_time vs ingested_time, timezone alignment (UTC vs local fiscal day), and SLA freshness indicator.
- **Visual & Aggregation Honesty**: Verify axis baselines, denominator visibility on rates, and Simpson's paradox / weighted-average safety.

## Simulate
- **Join Fan-Out Reconciliation**: Run `SUM(metric)` before and after every `LEFT JOIN`; any unexplained delta > 0% signals duplicate dimension rows or `M:N` fan-out.
- **Cross-Dashboard Parity Check**: Reconcile top-line Revenue/DAU against finance ledger or source-of-truth table; require <= 0.5% explainable variance (refund lag/FX).
- **Late-Data & Partial-Period Test**: Inspect today's / this week's trailing bar; verify incomplete current period is excluded or shaded, and late-arriving events (24-72h) trigger backfill windows.
- **Query Cost & Cardinality Scan**: Test dashboard load with worst-case 12-month filter + high-cardinality group-by; require p95 render < 5s without full-table scans > cost budget.
- **2-Minute Executive Skim Test**: Hide context prose; can a stakeholder read title, timeframe, comparison baseline, and threshold status accurately in < 120s?

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Silent `1:N` join fan-out | Joining orders to `order_items` or `user_tags` before summing | Revenue/sessions silently double- or triple-counted |
| Averaging averages | `AVG(daily_conversion_rate)` across uneven traffic days | Low-volume weekend distorts true weighted conversion rate |
| Incomplete period cliff | Chart plots partial "today" at 9am next to full 24h days | Triggers false outage alarms every morning |
| Unaligned timezones | Billing in UTC joined with ad spend in `America/Los_Angeles` | Midnight boundary mismatch corrupts daily ROAS |
| Vanity/orphan dashboard | 24 charts with no baselines, targets, or decision owners | Dashboard goes unread within 3 weeks of launch |
| Missing null/zero denominator guard | `clicks / impressions` without `NULLIF(..., 0)` | Dashboard crashes with divide-by-zero on low-volume segment |

## Edge Cases
- **Slowly Changing Dimensions (SCD Type 2)**: Joining historical transactions to current user plan tier rewrites past MRR when users upgrade/downgrade today.
- **Attribution / event deduplication**: Mobile SDK retries offline batch, producing duplicate `purchase` events unless deduped by `event_id`.
- **Currency & tax inclusion drift**: Mixing gross tax-inclusive checkout totals with net pre-tax subscription MRR across regions.
- **Row-level security leak**: Shared BI cache serves Manager A's filtered query result to Manager B.

## Personas
- **SQL Join Fan-Out Auditor**: Checks `COUNT(*)` vs `COUNT(DISTINCT primary_key)` on every intermediate CTE.
- **Hostile CFO**: Asks "why does this revenue number differ by $42K from the ERP close?" and demands exact filter lineage.
- **9am Morning Alarmist**: Panics at a 70% drop on the trailing partial-day bar unless marked incomplete.
- **Colorblind / Mobile Viewer**: Reads KPI cards on phone or red-green deficient display where status relies solely on hue without labels/icons.

## Line-Level & Implementation Checks
- **Join cardinality assertions**: Check `LEFT JOIN` / `JOIN` clauses against dimension tables join on unique keys (or pre-aggregated CTEs) so `COUNT(*)` never inflates fact-table sums.
- **Divide-by-zero & NULL propagation**: Verify every rate expression uses `NULLIF(denominator, 0)` and `COALESCE` is only applied *after* weighted numerator/denominator aggregation (`SUM(num) / NULLIF(SUM(den), 0)`), never `AVG(rate)`.
- **Explicit timezone conversion**: Confirm timestamp truncation (`DATE_TRUNC('day', ts AT TIME ZONE 'UTC')`) uses explicit timezones rather than session-local `DATE(ts)`.
- **Event deduplication**: Verify fact models deduplicate by `event_id` (`QUALIFY ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY ingested_at) = 1`) before summing revenue or conversions.

## Verification Commands
- `sqlfluff lint models/` — enforces SQL formatting, aliasing, and safe division conventions.
- `dbt test` — runs `unique`, `not_null`, and referential-integrity tests across fact/dimension models.
- `pytest -q tests/metrics/` — validates metric parity against golden reconciliation fixtures.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Aggregate Numerators and Denominators Before Dividing in BI**: Compute ratio metrics as `SUM(numerator) / SUM(denominator)` across the selected grain rather than averaging pre-aggregated daily or segment ratios, because averaging ratios weights low-volume buckets equally with high-volume ones and misstates overall KPIs.
- **BI Dashboard Ratio Metrics Sum Percentages Instead of Re-Aggregating**: Pre-computing conversion rates or averages in a materialized table and averaging those percentages across dashboard filters produces Simpson's-paradox errors. Store raw numerator and denominator counts and compute `SUM(num) / SUM(den)` at query time.
- **Summing Pre-Aggregated Daily COUNT(DISTINCT) Overcounts Users**: Storing daily `COUNT(DISTINCT user_id)` in a rollup table and summing those daily counts to compute weekly or monthly active users double-counts returning users. Store HyperLogLog (`HLL`) sketches or query distinct IDs at the target granularity.
- **Incremental BI Models Miss Late-Arriving Event Partitions**: Building an incremental warehouse model with `WHERE event_time > (SELECT MAX(event_time) FROM this)` silently drops mobile or webhook events that arrive hours after their `event_time`. Use a rolling lookback window (e.g., `>= MAX(event_time) - INTERVAL '3 days'`) with `MERGE`.
- **Coalescing Missing Telemetry to Zero Distorts BI Averages**: Replacing `NULL` sensor or survey values with `0` (`COALESCE(score, 0)`) before computing `AVG(score)` pulls down the mean and masks missing-data rates. Keep missing values as `NULL` for `AVG()` and track `NULL` rate as a separate data-quality metric.
- **BI Dashboard Mixes UTC Event Dates With Local-Timezone Filters**: Grouping analytics tables by `DATE(timestamp)` in UTC while users filter by local business timezone shifts late-evening transactions into the next day, causing finance-vs-product report mismatches. Store UTC timestamps and convert to the canonical business timezone before truncating to date.
- **BI Dashboard Queries Raw Event Tables Without Partition Pruning**: Backing interactive BI charts with `SELECT *` views over unpartitioned raw event tables forces full-table scans on every filter change, spiking warehouse compute bills and timing out dashboards. Pre-aggregate daily rollups and require partition-key filters.
- **BI Dashboards Mixing Calendar Months With Rolling Thirty-Day Windows**: Comparing a twenty-eight-day February or thirty-day month directly against a thirty-one-day month on raw count charts invents artificial dips and spikes that mislead executive reviews. Normalize time-series metrics to per-day rates or aligned equal-length rolling windows with explicit date labels.
- **Constrain Slowly Changing Dimension Joins to Effective Dates**: Join fact tables to Type-2 slowly changing dimensions using the fact timestamp bounded between `valid_from` and `valid_to` (or `is_current = true` for point-in-time views), because an unconstrained natural-key join multiplies fact rows across every historical dimension version.
- **Divergent Metric Definitions Across BI Dashboards**: Implementing independent SQL definitions for core KPIs such as active users or net retention across separate BI dashboards produces conflicting executive numbers. Centralize canonical metric logic in a shared semantic layer or versioned dbt model.
- **Breaking Parquet Column Type Changes Crash Downstream Readers**: Changing an existing Parquet/Iceberg column type (e.g., `INT32` to `INT64` or `STRING`) or renaming columns in place breaks older BI and Spark readers with schema-mismatch errors. Add new nullable columns instead and deprecate old ones over a migration window.
- When multiple BI charts copy-paste slightly different SQL filters for the same KPI like active users, executives see conflicting numbers in the same meeting; centralize canonical metric definitions in a single semantic layer.
- Altering upstream SQL metric definitions in place without versioning historical snapshots causes past quarter totals on executive dashboards to change retroactively without explanation. Version metric definitions in semantic layers and annotate chart timelines whenever calculation logic shifts.

