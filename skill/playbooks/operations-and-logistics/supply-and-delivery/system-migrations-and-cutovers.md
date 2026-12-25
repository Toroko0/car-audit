---
id: operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [migrations, cutover, rollback, data-integrity, downtime]
file_types: ["*.json", "*.yaml", "*cutover*", "*runbook*", "*migration*"]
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

## Line-Level & Implementation Checks
- **Per-Step Owner & Rollback Cmd:** Verify every row in the cutover runbook has `step_id`, `owner`, `est_minutes`, `verification_query`, and `rollback_cmd` (zero blank rollback paths before PONR).
- **80% Maintenance Window Cap:** Confirm `(Dry_Run_Hours * 1.35) + Smoke_Hours + Rollback_Window <= Maintenance_Window * 0.80`.
- **Explicit PONR & Go/No-Go Gate:** Verify runbook marks the exact `Point of No Return (PONR)` step with objective pass/fail criteria evaluated *before* crossing it.
- **Cent-for-Cent Parity & Edge Records:** Check reconciliation script asserts `0.00` delta on financial sums and tests null emails, Unicode/emoji, canceled records, and UTC timestamps.
- **Indexed `legacy_external_id`:** Confirm target schema preserves `legacy_external_id` as an indexed field on every migrated record.
- **Downstream Mute & Read-Only Legacy:** Verify webhooks/BI ETL are muted pre-cutover, re-pointed post-cutover, and legacy system remains read-only for `>= 30–90 days`.

## Verification Commands
```bash
# Flag TBD steps or missing rollback/PONR markers in cutover runbooks
rg -n "TBD|TODO|PONR|rollback" *cutover* *runbook* *migration* *.md *.csv 2>/dev/null || true

# Validate cutover runbook CSV for missing owners, missing rollback steps, or total duration > 80% of window
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["step_id"] for x in r if not x.get("owner") or (x.get("before_ponr")=="true" and not x.get("rollback_cmd"))]; print("Unsafe cutover steps:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never attempt a big-bang cutover whose rollback + recovery time exceeds the remaining maintenance window (`Dry_Run + Rollback <= 0.80 * Window`).
- Always preserve `legacy_external_id` as an indexed field on every migrated record and keep the legacy system read-only for `>= 30–90 days` post-cutover.
- **Database Migration Dual Write Tombstone Deletion Sync**: When executing zero-downtime database migrations with dual-write proxies, failing to propagate deletion events from the primary to secondary database leaves resurrected phantom records; replicate deletion operations explicitly across dual-write targets.
- **System Migration Cutover Skipping Dual-Write Parity Checks**: When a database or platform migration switches read traffic directly after initial backfill without running continuous dual-write checksum comparisons, silent drift corrupts records; verify automated parity diffs for 48 hours before cutover.
- **Cutover Failing to Lower DNS TTL 48 Hours Ahead**: Leaving DNS record TTLs at 24 hours until the moment of a platform cutover forces cached resolvers to route traffic to the old environment for a full day. Lower DNS TTLs to 60 seconds at least 48 hours before cutover.
- **System Cutover Missing Go-No-Go Rollback Cutoff**: Executing a production cutover without a hard rollback deadline and tested reverse-sync path leaves teams trapped in a partially migrated state when post-cutover defects emerge. Define an explicit go-no-go cutoff time and dry-run rollback before cutover.
- Timing data-migration dry runs exclusively on tiny synthetic staging subsets underestimates index rebuilds, lock durations, and backfill windows by orders of magnitude during live cutover. Rehearse migrations against anonymized full-scale production clones before approving maintenance windows.
- Scheduling major platform migrations for Friday afternoon exposes delayed edge-case bugs when most senior engineers and vendor contacts are offline for the weekend. Execute high-risk cutovers early in the business week with full engineering coverage and rollback windows intact.
- Institute a brief change-freeze covering unrelated schema, DNS, and config updates right around major production cutovers. Parallel unrelated edits complicate root-cause isolation if post-cutover checks fail.
- Starting a production migration without an explicit rollback deadline and tested backout criteria leaves teams improvising forward fixes under escalating downtime once live writes diverge. Define exact abort thresholds, a firm rollback clock, and verified state reversal steps before cutover.
- Define a hard go-no-go rollback checkpoint timestamp in every maintenance window before beginning irreversible schema or DNS cutovers. Open-ended troubleshooting drags outages past agreed windows until teams lose daylight to restore the legacy system safely.
- Running a production cutover without a pre-agreed go-no-go deadline and tested rollback trigger leaves teams improvising reversals after writes diverge; define an explicit rollback cutoff time and rehearse reversion on staging before launch.
- Switching all users directly to a replacement system overnight without a parallel shadow-run period prevents reconciling subtle edge-case discrepancies before legacy shutdown. Run both systems in parallel with automated diff checks and keep a tested rollback switch active until parity holds.
- Sizing maintenance windows from toy staging databases hides multi-hour bulk transfer and index-rebuild durations until live cutover night. Rehearse once against a full production-scale snapshot first.
- Benchmark schema and data-migration scripts against a realistic full-size anonymized copy of production data before scheduling maintenance windows. Tiny dev fixtures finish in milliseconds while multi-million-row tables lock for hours.
- Run shadow-read comparisons measuring response parity between legacy and target systems under live read traffic before flipping primary writes. Direct write cutovers expose subtle schema or rounding differences directly to customers.
- Flipping production traffic straight to a rewritten backend without shadowing real requests against the legacy system leaves subtle calculation discrepancies hidden until customers complain; run parallel shadow diffs before cutover.
- Starting a production cutover without pre-defined abort metrics and a hard point-of-no-return timestamp traps teams in sunk-cost troubleshooting during active outages. Define exact rollback thresholds before maintenance begins.
- Having keyboard operators double as status reporters splits focus during delicate production switches and omits exact rollback timestamps. Assign one dedicated scribe to track milestones and external updates.
- Validating database or file migrations solely by matching row counts overlooks encoding corruption, dropped decimals, and NULL swaps. Compare aggregate sums and sampled cryptographic checksums across source and target.
- Restarting a partially failed migration import script without deterministic idempotency keys inserts duplicate records that corrupt reconciliation totals and complicate rollback. Key every batch write on the legacy record identifier and verify upsert behavior during dry runs.
- Running bulk data migrations with lenient importer defaults can silently truncate long descriptions or notes when target column lengths are smaller than legacy fields. Enable strict schema validation during dry runs and fail any row whose field byte length exceeds target limits.
- Adding a fixed numeric offset to legacy keys during dual-source cutovers can silently cross the signed 32-bit integer ceiling and cause key collisions or failed inserts. Audit maximum key bounds before migration and widen target primary keys to 64-bit integers or UUIDs prior to bulk load.
- Bulk-importing legacy rows with explicit numeric identifiers leaves target database sequences lagging behind the maximum imported ID, triggering silent insert failures or primary-key collisions on live cutover. Advance every auto-increment sequence past the maximum migrated ID plus a safety margin prior to opening traffic.
- Running a historical data import with default outbound notification webhooks enabled floods customers with stale welcome or invoice emails. Explicitly disable outbound email, SMS, and webhook triggers inside the migration runbook before bulk loading, and re-enable them only after post-cutover parity checks pass.
- Lowering traffic switchover timeouts only on cutover morning leaves remote clients writing to the old system for hours. Lower record lifetimes forty-eight hours early and monitor old-endpoint write volume before freezing.
- Scheduling a live data migration in local wall-clock time without UTC anchors silently shifts cron jobs, token expiries, and log ordering across regional nodes. Convert every cutover milestone, freeze window, and batch schedule to UTC before execution.
- Resetting auto-increment counters in a replacement database without advancing past the maximum legacy identifier triggers silent write failures or duplicate-key collisions once live traffic ramps up. Seed every target sequence at least ten percent above the peak source ID during cutover preparation.
