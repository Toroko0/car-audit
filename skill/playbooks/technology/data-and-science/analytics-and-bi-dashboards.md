---
id: technology/data-and-science/analytics-and-bi-dashboards
pillar: technology
subdomain: data-and-science
tags: [analytics, bi-dashboards, sql, metrics, data-quality]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
