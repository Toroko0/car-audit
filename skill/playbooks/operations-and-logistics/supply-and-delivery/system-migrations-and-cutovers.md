---
id: operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [migrations, cutover, rollback, data-integrity, downtime]
---
# Domain Playbook: System Migrations and Cutovers

*Covers: CRM/ERP/billing/platform migrations, cutover runbooks, freeze windows, parity reconciliation, and point-of-no-return gates.*

## Map
- **Scope, Inventory & Shadow Data:** List every table, workflow, webhook, report, integration, and manual CSV export reading/writing the legacy system.
- **Freeze & Delta-Sync Window:** Map when legacy writes stop (or how deltas capture during migration) so records edited mid-cutover aren't lost.
- **Reconciliation & Parity Checks:** Define exact row counts, financial sum checksums, permission spot-checks, and referential integrity assertions before opening live traffic.
- **Point of No Return (PONR) & Rollback Plan:** Pinpoint the exact minute/step after which rollback becomes impossible or destructive, with an explicit Go/No-Go gate right before it.
- **Parallel Run & Legacy Decommission:** Specify how long the old system stays read-only for audit/dispute lookup before license cancellation and archival.

## Simulate
- **Data Volume & Cutover Window Math:** Run a full-scale dry run on anonymized prod-sized data: compute `Extrapolated Cutover Duration = Dry_Run_Hours * 1.35` plus `Smoke_Check_Hours + Rollback_Decision_Window`. Flag if `Total > Maintenance_Window * 0.80` (you need enough remaining window to roll back *and* recover before Monday 08:00!).
- **Financial & Count Parity Verification:** Reconcile `Source Sum(balances/invoices/active_users) == Target Sum` to the cent (`0.00` unexplained delta), plus check edge records: null emails, Unicode names, archived/canceled subscriptions, and historical tax rates.
- **Mid-Cutover Failure & Rollback Drill:** Abort the cutover at `75%` completion (before PONR): trace exact steps to re-enable legacy writes, notify internal staff, and clean partial target records without corrupting state.
- **Downstream Integration Blast Trace:** Walk every external integration (webhooks, BI dashboards, accounting exports, Zapier flows, support widgets) during cutover: verify old endpoints don't silently fail or write orphan records post-switch.
- **Day-1 User & Permission Spot Test:** Log into the new system as 4 non-admin roles (Sales rep, Finance clerk, Support agent, Read-only exec) immediately post-cutover to verify permissions, views, and saved filters work.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Toy-dataset dry run | Staging test migrated 500 clean rows; prod has 2M messy rows | Real cutover runs 14 hours instead of 2, spilling into Monday business hours |
| Missing freeze / delta capture | Staff edit legacy CRM deals during 6-hour migration | Weekend edits vanish silently in new system, causing lost orders |
| No PONR / rollback timing | Team realizes cutover failed at `T+5h` with 30 min left | Too late to roll back cleanly; users forced onto half-broken new platform |
| Orphaned downstream syncs | Billing/BI connectors still poll old database or old IDs | Finance reports double-count or drop 3 days of revenue post-cutover |
| Premature legacy shutoff | Old system deleted on Day 2 to save SaaS renewal fee | Historical audit requests, refunds, or unmapped custom fields are lost forever |
| Admin-only post-cutover smoke test | Migration lead tests as SuperAdmin; declares "all green" | Frontline support and warehouse teams locked out on Monday morning |
| Dirty-data crash mid-batch | Row #418,200 has malformed phone/date format | Unvalidated batch script aborts 70% through with no resume checkpoint |

## Edge Cases
- **ID collision / mapping loss:** Auto-increment IDs shift in the new system, breaking external support tickets or webhook references storing the legacy ID.
- **Timezone shift on migrated timestamps:** Legacy naive timestamps interpreted as local vs. UTC shift invoice due dates and SLA clocks by 5–8 hours.
- **In-flight approvals & open carts:** Pending POs, active subscription renewals, or half-completed forms span the cutover boundary and stall in limbo.
- **Rate-limited SaaS API import:** Target SaaS caps bulk API at 100 req/min, turning a 500k-record migration into an 83-hour import unless bulk loader is negotiated.
- **Duplicate email / merged-account clash:** Legacy allowed 2 accounts with same email; target enforces unique email constraint and silently skips or merges wrong profile.

## Personas
- **Monday-Morning Frontline Operator:** Opens the new system at 08:30 with 20 waiting customers; tests role permissions, search speed, and core workflows.
- **Financial Controller:** Demands exact cent-for-cent balance parity and untouched closed-period tax records before signing off Go-Live.
- **Cutover Commander (At PONR Gate):** Must decide Go vs. Abort at `02:00` under fatigue; tests objective Go/No-Go metrics and rollback time remaining.
- **Legacy Integration Owner:** Maintains BI/warehouse ETL and webhook consumers; tests schema/ID mapping and cutover mute/unmute steps.
- **Dirty-Data Gremlin:** Represents legacy rows with trailing spaces, null required fields, duplicate emails, and emoji characters.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never attempt a big-bang cutover whose rollback + recovery time exceeds the remaining maintenance window (`Dry_Run + Rollback <= 0.80 * Window`).
- Always preserve `legacy_external_id` as an indexed field on every migrated record and keep the legacy system read-only for `>= 30–90 days` post-cutover.
