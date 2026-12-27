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
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Quoted production != landed lead time | Plan uses "25-day production" as delivery date | Goods arrive 7 weeks late after ocean transit, customs holds, and warehouse intake |
| 100% upfront / blind balance release | Final 70% wired on shipping invoice without PSI | Container arrives full of out-of-spec units with zero leverage for rework |
| Paper-only "backup vendor" | Secondary vendor listed in slide deck, never sampled | When primary fails, qualifying backup still takes 4 months of tooling/testing |
| Hidden Tier-2 monopoly | Two "competing" Tier-1 assemblers buy from same sole chip/glass plant | Regional disruption or factory fire takes out both suppliers simultaneously |
| Unowned factory tooling | Supplier builds custom molds with no IP/transfer clause | Vendor hikes prices 30% knowing buyer cannot move molds to another plant |
| Lunar New Year / peak blackout miss | PO placed 2 weeks before factory 3-week holiday shutdown | Order sits untouched for a month, then enters congested post-holiday queue |
| DDP blind-spot customs fraud | Freight forwarder quotes suspiciously cheap DDP | Forwarder under-declares customs value; buyer's cargo seized at border |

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Tie the final `50–70%` supplier payment milestone strictly to a passed third-party Pre-Shipment Inspection (PSI) against a signed golden sample, never to factory self-reporting.
- Model end-to-end landed lead time (including customs, port dwell, and warehouse intake) and enforce written Engineering Change Notice (ECN) consent before any sub-component substitution.
- **Single-Port or Carrier Concentration Halting Freight**: Routing all imported inventory through a single ocean port or freight carrier leaves fulfillment paralyzed during dock strikes, weather closures, or customs backlogs. Pre-qualify a secondary carrier and alternate port of entry before peak season.
- Computing safety stock strictly from mean supplier shipping days causes stockouts every time customs delays or seasonal congestion hit tail delivery durations. Base reorder points on upper-percentile observed lead times rather than simple averages.
- Relying on a single vendor for a critical component without a pre-qualified backup turns any factory outage into an immediate line stop; qualify an alternate supplier with small periodic split orders so failover tooling remains active.
- Vetting only tier-one finished-goods vendors overlooks shared upstream chemical or wafer suppliers that halt multiple factories simultaneously. Map critical sub-tier inputs for top revenue SKUs.
- Map annual overseas supplier holiday shutdowns such as Lunar New Year or summer factory closures directly into procurement reorder calendars 90 days in advance. Standard monthly lead times miss multi-week production halts completely.
- Optimizing unit cost strictly by accepting huge supplier minimum order quantities freezes cash inside months of unsold stock and drives storage fees. Balance unit margin against inventory turn speed and shelf-life limits.
- Signing long-term exclusive supply agreements with no cure-period exit blocks switching to backup vendors during prolonged outages. Define explicit maximum delay caps triggering penalty-free alternate sourcing.
- Planning low-volume pilot runs without confirming supplier MOQs ties up working capital in excess stock or triggers unexpected setup surcharges; verify MOQ tiers and shelf-life expiry before finalizing purchase orders.
- Require written disruption notice within 48 hours and documented alternate-sourcing triggers inside critical supplier agreements. Late informal updates rob procurement teams of lead time needed to secure backup capacity.
- Splitting orders between two suppliers that share the same port or power grid creates an illusion of redundancy during regional disruptions. Diversify secondary suppliers across independent logistics corridors.
- Relying on a single vendor for a bottleneck component with extended lead times and no pre-qualified alternate halts production entirely during supplier disruptions. Maintain a qualified secondary source and hold safety stock proportional to the observed tail lead time.
- Comparing international supplier unit prices without confirming exact Incoterms such as EXW versus DDP leaves unexpected port-handling, freight, and import-duty invoices blowing up landed cost budgets. Require every quote to state standardized Incoterms and calculate total landed cost to the warehouse door.
- Compute inventory reorder points using both demand variance and supplier lead-time standard deviation rather than average lead times alone. Relying on mean shipping duration leaves fulfillment exposed to stockouts whenever port or carrier delays spike.
- Relying on one sole supplier for a long-lead component turns any factory shutdown or customs delay into a total line stoppage. Pre-qualify a secondary supplier with active periodic test orders and hold safety stock sized to the longer alternate lead time.

- Evaluate criticality, market alternatives, and sub-tier dependencies for every single-source supplier, documenting mitigation plans (secondary sourcing, buffer stock, or contractual controls) before concentration risk causes a disruption.
- Evaluating procurement teams strictly on lowest unit purchase price encourages shifting volume to unvetted suppliers whose defect rates and delays inflate total landed cost. Pair unit-cost metrics with on-time delivery, defect rates, and rework cost tracking.
- Adding extra protective void fill can push a light shipment just over a carrier's dimensional-weight divisor boundary and sharply inflate expedited freight bills. Measure final packed carton dimensions against carrier divisor thresholds before approving air-freight quotes.
- Reusing domestic country-of-origin or safety markings on international shipments triggers customs detention and costly relabeling fees at the port of entry. Validate exact destination-market labeling rules with the customs broker before production packaging closes and photograph sample cartons pre-shipment.
- Pairing tight just-in-time replenishment with cross-border shipments subject to random customs holds turns routine inspection delays into full production line stoppages. Maintain a decoupled customs-dwell buffer proportional to historical clearance variance for imported critical parts.
- Assuming a purchase order cancellation email stops production immediately risks receiving and paying for obsolete stock already in transit. Require written factory acknowledgment of cut-off status before reallocating budget or releasing a replacement order.
- Issuing a purchase order against an undated supplier quote lets raw-material surcharges apply silently at production start rather than order acceptance. Require a written price-validity period and explicit change-order sign-off before releasing deposits on long-lead items.
- Minor material or assembly changes near harmonized tariff code boundaries can reclassify an imported shipment into a much higher duty band, causing unexpected customs holds and landed-cost spikes. Validate binding tariff classifications and origin rules before locking supplier production orders.
- Bundling multiple low-value supplier orders into one air shipment can push declared customs value past de minimis thresholds, triggering formal entry inspections, brokerage fees, and multi-day clearance holds. Model landed cost and transit variance separately above and below applicable import limits.
- Ordering on standard rolling lead times without mapping supplier factory shutdowns triggers unannounced multi-week delays. Sync purchase-order triggers to each supplier regional holiday calendar sixty days ahead.
- Calculating supplier delivery dates from your domestic calendar silently misses multi-week regional factory shutdowns and port closures in the origin country. Maintain a shared supplier holiday calendar and lock purchase orders ahead of peak shutdown windows.
- Placing a purchase order slightly above full-container cubic capacity triggers disproportionate less-than-container overflow freight and handling surcharges for the leftover pallets. Trim or stage excess carton volume to land inside whole container boundaries before issuing the final PO.
- When a supplier quietly substitutes a sub-tier raw material or packaging resin during cost-down without notice, downstream products pass incoming count checks yet fail shelf-life, bonding, or compliance tests in the field; include mandatory written change-notification (`PCN`) clauses inside supplier agreements and run periodic lot audits.
