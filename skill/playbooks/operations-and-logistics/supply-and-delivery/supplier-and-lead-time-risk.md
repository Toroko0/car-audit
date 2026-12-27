---
id: operations-and-logistics/supply-and-delivery/supplier-and-lead-time-risk
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [suppliers, lead-time, sourcing, risk, quality]
file_types: ["*.xlsx", "*supplier*", "*bom*", "*po*", "*qc*"]
---
# Domain Playbook: Supplier and Lead-Time Risk

*Covers: Vendor dependency mapping, dual-sourcing, factory/freight lead times, quality inspection gates, MOQ/cash traps, and tariff/customs shocks.*

## Map
- **Tier-1 and Tier-2 Dependency Map:** Identify single-source suppliers, shared sub-components (chips, resins, specialized packaging), and geographic concentration in one port/region.
- **End-to-End Lead Time Breakdown:** Split total lead time into `Raw Material + Production + Pre-Ship QC + Inland Trucking + Export Customs + Ocean/Air Transit + Import Clearance + 3PL Putaway`.
- **Quality & Pre-Shipment Inspection (PSI) Gates:** Confirm AQL sampling standards, golden-sample sign-offs, and hold-back payment milestones (`30% deposit / 70% after pass PSI`) before cargo leaves factory.
- **Commercial Terms & Risk Transfer (Incoterms):** Verify exact Incoterm (`EXW`, `FOB`, `DDP`, `CIF`), insurance coverage, tooling ownership IP clauses, and force-majeure remedies.
- **Qualification & Warm-Backup Readiness:** Check whether qualified secondary vendors hold active NDAs, tooling drawings, and tested trial runs rather than being untested names on a list.

## Simulate
- **Worst-Case Lead-Time Buffer Math:** Compare `Quoted Factory Lead Time (30d)` vs. `Real Door-to-Dock P90 (30d prod + 5d QC + 28d ocean + 10d port/customs + 5d 3PL = 78d)` plus seasonal surges (Lunar New Year `+21–30d`, Q4 port congestion `+14d`). Flag any launch/inventory plan built on best-case `EXW` quotes.
- **Single-Supplier Failure Simulation:** Knock out your top SKU's sole vendor or primary port for 45 days: compute weekly revenue loss vs. cost of carrying strategic safety stock or qualifying a second-source supplier (`Dual-Source ROI`).
- **Defect-At-Dock Catch Test:** Simulate a factory shipping 5,000 units with a 12% cosmetic/functional defect rate: verify `Pre-Shipment Inspection` happens *at the factory before the 70% balance release*, rather than discovering defects 6 weeks later at the domestic 3PL.
- **MOQ & Working-Capital Trap Check:** Compare vendor MOQ (e.g., 10,000 units) against 6-month conservative demand (`3,000 units`): expose 20-month cash lockup and obsolescence risk if product specs change.
- **Tariff / Freight Rate Spike Stress Test:** Increase landed freight cost by `+40%` and import duty by `+15%`: verify unit gross margin remains positive and air-freight emergency split-shipping rules are pre-calculated.

## Typical Failures
|Anti-Pattern|Symptom / Trigger|Failure Mode|
|:---|:---|:---|
|Quoted production != landed lead time|Plan uses "25-day production" as delivery date|Goods arrive 7 weeks late after ocean transit, customs holds, and warehouse intake|
|100% upfront / blind balance release|Final 70% wired on shipping invoice without PSI|Container arrives full of out-of-spec units with zero leverage for rework|
|Paper-only "backup vendor"|Secondary vendor listed in slide deck, never sampled|When primary fails, qualifying backup still takes 4 months of tooling/testing|
|Hidden Tier-2 monopoly|Two "competing" Tier-1 assemblers buy from same sole chip/glass plant|Regional disruption or factory fire takes out both suppliers simultaneously|
|Unowned factory tooling|Supplier builds custom molds with no IP/transfer clause|Vendor hikes prices 30% knowing buyer cannot move molds to another plant|
|Lunar New Year / peak blackout miss|PO placed 2 weeks before factory 3-week holiday shutdown|Order sits untouched for a month, then enters congested post-holiday queue|
|DDP blind-spot customs fraud|Freight forwarder quotes suspiciously cheap DDP|Forwarder under-declares customs value; buyer's cargo seized at border|

## Edge Cases
- **Silent spec substitution ("quality fade"):** Vendor swaps adhesive, resin, or power supply IC in Batch 4 without notice, causing field failures months later.
- **Sub-component obsolescence (EOL):** One $0.40 sensor hits end-of-life, halting assembly of a $400 hardware unit with zero drop-in replacement qualified.
- **Port strike / canal reroute:** Maritime bottleneck adds 18–25 days overnight, doubling container spot rates and delaying seasonal inventory past peak window.
- **Compliance / certification expiry:** Missing UL, CE, FCC, or RoHS test report triggers random customs destruction hold on arrival.
- **Currency clause exposure:** Supplier quote in USD assumes fixed FX band; 8% local currency move triggers surprise surcharge mid-PO.

## Personas
- **Sourcing Manager (During Disruption):** Primary factory floods or misses delivery; tests whether Tier-2 drawings, golden samples, and backup MOQs are ready to execute.
- **QA Inspector (Pre-Shipment):** Visits factory floor with golden sample and AQL checklist; exposes vague "high quality" specs lacking objective tolerance bounds.
- **CFO / Cash-Flow Controller:** Reviews MOQ commitments and freight spikes; tests working-capital burn and dead-stock exposure.
- **Customs / Trade Compliance Broker:** Audits HS codes, origin certificates, and DDP invoices; exposes undervaluation penalties and missing safety certs.
- **Product Engineer (Dealing with Quality Fade):** Traces Batch 4 field returns back to unapproved component swaps; tests change-control (ECN) contract clauses.

## Line-Level & Implementation Checks
- **Landed Lead-Time Breakdown:** Verify SKU/PO schedules model full `Production + PSI + Inland + Export + Ocean/Air + Import Customs + 3PL Putaway` plus seasonal surges (LNY `+21–30d`, Q4 `+14d`)—never bare `EXW` factory days.
- **PSI-Gated Final Payment:** Confirm PO payment terms hold `50–70%` balance strictly until third-party Pre-Shipment Inspection (PSI) passes against a signed golden sample.
- **Tier-1 & Tier-2 Single-Source Flags:** Check BOM/supplier sheet for sole-source parts/ports lacking a qualified warm backup with active NDA and drawings.
- **Tooling IP & ECN Consent Clauses:** Verify custom mold/tooling contracts assign buyer IP/transfer rights and require written Engineering Change Notice (ECN) approval before any component swap.
- **MOQ vs. 6-Month Demand Check:** Flag any vendor MOQ exceeding `6–9 months` of conservative demand to prevent working-capital lockup.
- **Compliance Certs & Margin Stress:** Verify `HS_code`, `UL/CE/FCC/RoHS` test reports, and positive unit margin under `+40% freight` and `+15% duty` shocks.

## Verification Commands
```bash
# Flag bare EXW lead-time assumptions, missing PSI gates, or TBD items in PO/BOM docs
rg -n "TBD|TODO|EXW" *supplier* *bom* *po* *qc* *.md *.csv 2>/dev/null || true

# Check supplier/BOM CSV for missing landed_lead_days, psi_required, or unbacked single-source SKUs
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["sku"] for x in r if not x.get("landed_lead_days") or x.get("psi_required")!="true" or not x.get("backup_supplier")]; print("Supplier risk rows:", bad)' <target_file>
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Tie the final `50–70%` supplier payment milestone strictly to a passed third-party Pre-Shipment Inspection (PSI) against a signed golden sample, never to factory self-reporting.
- Computing safety stock strictly from mean supplier shipping days causes stockouts every time customs delays or seasonal congestion hit tail delivery durations. Base reorder points on upper-percentile observed lead times rather than simple averages.
- Require written disruption notice within 48 hours and documented alternate-sourcing triggers inside critical supplier agreements. Late informal updates rob procurement teams of lead time needed to secure backup capacity.
- Map annual overseas supplier holiday shutdowns such as Lunar New Year or summer factory closures directly into procurement reorder calendars 90 days in advance. Standard monthly lead times miss multi-week production halts completely.
