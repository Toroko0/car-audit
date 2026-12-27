---
id: operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [inventory, fulfillment, warehouse, 3pl, sku]
file_types: ["*.xlsx", "*.json", "*inventory*", "*sku*", "*wms*", "*fulfillment*"]
---
# Domain Playbook: Inventory and Fulfillment Ops

*Covers: Stock forecasting, reorder points, warehouse/3PL pick-pack-ship workflows, cycle counts, SKU hygiene, and reverse logistics.*

## Map
- **SKU Master & Barcode Discipline:** Verify unique canonical SKUs across storefront, ERP, and 3PL/WMS, with physical barcode labels matching system units (each vs. inner pack vs. master carton!).
- **Reorder Point (ROP) & Safety Stock Formula:** Confirm explicit lead-time demand + safety buffer calculations per SKU velocity tier rather than gut-feel reorders.
- **Order-to-Ship Cutoff & SLA:** Map daily carrier cutoff times, pick/pack capacity per shift, and automated hold rules (fraud, invalid address, split shipment).
- **Inventory Sync & Oversell Prevention:** Check sync cadence between WMS and sales channels, reservation locks during checkout/bundles, and backorder/pre-order flags.
- **Reverse Logistics & Quarantine:** Trace return inspection, restock vs. damage write-off grading, and automated inventory restoral gates.

## Simulate
- **Reorder Point & Stockout Math:** Compute `ROP = (Avg_Daily_Units * Supplier_Lead_Days) + Safety_Stock`, where `Safety_Stock = Z_1.65 * StdDev_Daily * sqrt(Lead_Days)` (or minimum `14–21 days` cover for erratic supply). Flag any hero SKU whose `On_Hand + On_Order` hits `0` before the next PO arrives!
- **Peak-Promo Throughput Stress Test:** Multiply normal daily orders by `5x` (Black Friday / viral drop): compare `Peak Daily Orders` vs. `Max Pick-Pack Lines/Shift` and packing-station tape/box consumables; calculate exact backlog days if capacity caps out.
- **Unit-of-Measure (UoM) & Bundle Mismatch Check:** Trace receiving 1 master carton of 24 units and selling a 3-pack bundle online: verify whether WMS counts `1` carton or `24` eaches (classic 24x stock phantom error!) and whether bundle stock dynamically caps at `min(component_stock / qty_per_bundle)`.
- **Damaged Return & Phantom Stock Drill:** Simulate 100 customer returns where 20% are unsellable: verify RMA quarantine bin keeps damaged units *excluded* from `Available_To_Promise (ATP)` until QA disposition.
- **Cycle-Count Variance Check:** Run an ABC cycle-count cadence (A-items monthly, B quarterly, C semi-annually) and trace how shrinkage `> 2%` triggers bin lock and root-cause audit instead of silent adjustment.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Carton vs. each UoM confusion | Receiving logs 50 cases as 50 single units (or vice versa) | Storefront oversells 1,000 non-existent items or halts sales with full warehouse |
| Batch-synced bundle inventory | Bundle SKU updated once nightly across 3 channels | Viral spike oversells component SKU by 400 units before midnight sync |
| Missing shipping cutoff buffer | Carrier picks up at 16:00; same-day promise stays open until 16:00 | Orders placed at 15:45 miss truck, breaking paid expedited shipping SLA |
| Returned goods auto-restocked | RMA system credits ATP immediately on carrier scan | Customers buy opened, broken, or missing-parts returns shipped straight back out |
| Zero safety stock on long-lead SKUs | Reorder triggered only when shelf looks low | 45-day ocean freight lead time guarantees 5-week stockout on hero products |
| Shared bin / unlabeled variants | Size M and Size L or v1 and v2 stored in adjacent open bins | High mis-pick rate drives double shipping costs and angry replacements |
| Forgotten packaging / label stock | Warehouse stocks out of custom mailers or thermal labels | 800 picked orders sit unshipped on dock waiting for cardboard boxes |

## Edge Cases
- **Split-shipment margin wipeout:** Multi-item order splits across 2 regional 3PL nodes, doubling shipping cost and erasing order gross margin.
- **Lot / expiration FEFO failure:** Perishable, cosmetic, or battery SKUs picked LIFO instead of FEFO (First Expired, First Out), leaving expired stock unsellable.
- **Hazmat / lithium carrier rejection:** Product with embedded battery or aerosol ships air-express without UN3481 label, triggering carrier hold/fine.
- **PO quantity short-ship / over-ship:** Vendor delivers 880 instead of 1,000 units; AP pays for 1,000 while WMS quietly drifts by 120 units.
- **Address validation failure on international:** Missing phone number or customs HS code stalls DHL/FedEx clearance for 7 days.

## Personas
- **Warehouse Picker (Peak Shift):** Moves 120 lines/hour; exposes lookalike SKU bins, missing barcodes, and unclear pack-slip bundle breakdowns.
- **Demand Planner (Post-Promo):** Faces erratic spikes and 60-day factory lead times; tests ROP formulas, MOQ constraints, and cash-tied safety stock.
- **3PL Account Coordinator:** Investigates lost pallets and SLA breaches; tests receiving ASN accuracy, cycle-count variance logs, and claims windows.
- **Impatient Expedited Buyer:** Pays $25 for Next-Day Air at 15:50; tests cutoff timestamps, backorder transparency, and split-ship alerts.
- **Returns QA Clerk:** Opens 50 mixed-condition return boxes daily; tests quarantine statuses, restock criteria, and refurbishment routing.

## Line-Level & Implementation Checks
- **Canonical SKU & Explicit UoM:** Verify every SKU row has a unique `sku_id`, matching barcode, and explicit `uom` (`each` vs. `inner_pack` vs. `master_carton`) at ASN receiving.
- **ROP & Safety Stock Math:** Check `ROP = (Avg_Daily_Units * Supplier_Lead_Days) + Safety_Stock`—flag any active SKU where `On_Hand + On_Order` reaches `0` before next PO arrival.
- **Dynamic Bundle ATP Cap:** Confirm bundle SKU `Available_To_Promise` equals `min(component_atp // qty_per_bundle)` synced in real time (not nightly batch).
- **>= 90-Min Carrier Cutoff Buffer:** Verify storefront same-day shipping cutoff sits `>= 90 minutes` prior to actual carrier trailer pull.
- **RMA Quarantine Exclusion:** Confirm returned items land in `quarantine` bin (`ATP = 0`) until QA disposition—never auto-restocked on carrier scan.
- **FEFO, Hazmat & Customs Fields:** Check perishable/battery SKUs for `FEFO` picking + `UN3481` hazmat flags, and international orders for `HS_code` + recipient phone.

## Verification Commands
```bash
# Flag ambiguous UoM, missing HS codes, or TBD entries in SKU/WMS docs
rg -n "TBD|TODO" *inventory* *sku* *wms* *fulfillment* *.md *.csv 2>/dev/null || true

# Validate SKU master CSV for missing UoM, zero/negative ROP, or quarantine stock leaking into ATP
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["sku_id"] for x in r if x.get("uom") not in ("each","inner_pack","master_carton") or float(x.get("rop",0))<=0]; print("Invalid SKU rows:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always enforce explicit barcode + unit-of-measure verification (`eaches` vs. `cases`) at warehouse receiving (`ASN check`) and quarantine all customer returns out of `Available_To_Promise` until inspected.
- Set the storefront same-day dispatch cutoff `>= 90 minutes` prior to actual carrier trailer pull so late orders do not breach paid expedited SLAs.
- **Cycle Counting Omitting High-Value ABC Velocity Tiers**: Auditing every warehouse SKU at the same annual frequency lets shrinkage and miscounts accumulate unnoticed in fast-moving high-value items while over-checking slow low-cost stock. Classify inventory with ABC velocity tiers and schedule frequent cycle counts on top revenue and shrinkage SKUs.
- **Safety Stock Calculated From Mean Demand Ignoring Lead-Time Variance**: Sizing warehouse safety stock using average lead time alone underestimates stockout risk whenever supplier delivery variance spikes or demand clusters seasonally. Include both demand standard deviation and supplier lead-time variance in reorder-point formulas and review parameters monthly.
- **Perishable Fulfillment Skipping FEFO Lot Rotation**: When warehouse pickers pull newly arrived pallets from front aisles instead of oldest-expiration lots, perishable stock expires in rear racks and causes write-offs; enforce First-Expired-First-Out (FEFO) bin-level picking scans.
- **Order Batching Amplifying Supply Chain Bullwhip Effect**: Batching downstream demand into infrequent bulk purchase orders without sharing point-of-sale sell-through data amplifies upstream inventory swings and stockouts. Replenish in smaller, more frequent batches and share real-time demand signals.
- **Phantom Inventory From Annual-Only Physical Counts**: Relying on a single annual physical inventory count allows shrinkage, mis-picks, and unlogged damage to create phantom stock that oversells online. Run weekly ABC cycle counts on high-velocity SKUs to keep ERP quantities accurate.
- **Warehouse Fulfillment Missing FIFO Expiration Enforcement**: Allowing pickers to pull newly arrived pallets from the front of racking without first-in-first-out bin rotation leaves older perishable or warranty-bounded stock expiring quietly in back slots. Enforce lot-number scan verification at pick time and design flow racks for physical FIFO replenishment.
- **Warehouse Safety Stock Lead Time Variability Underflow**: When calculating inventory reorder points, relying solely on average supplier lead times without factoring in lead time standard deviation causes stockout underflows during supplier shipping delays; incorporate lead time variance into safety stock formulas.
- Restocking returned customer merchandise straight back into sellable pick bins without visual and functional grading sends damaged or incomplete items to the next buyer, compounding refund rates. Route all returns through a dedicated quarantine inspection zone before restocking or liquidating.
- Advertising late same-day order cutoffs after courier trucks already departed creates preventable next-day SLA misses and angry tracking calls. Align storefront cutoff banners directly to warehouse pickup scans.
- Advertising unconditional free returns without modeling inspection labor, repacking damage, and un-resellable liquidation rates erodes fulfillment margins silently on high-return categories. Track net return recovery cost per SKU and tighten sizing guides or defect checks on outlier items.
- Track shipping boxes, labels, thermal tape, and void-fill stock inside the same reorder system as sellable SKUs with pre-peak safety buffers. Running out of custom cartons halts order dispatch even when warehouse shelves are completely full.
- Cutting unit box cost with lighter inserts without running carrier drop tests multiplies damaged-in-transit replacements that wipe out freight savings. Validate packaging changes on sample shock shipments first.
- Run rolling ABC cycle counts focused most frequently on high-value or fast-moving SKUs rather than pausing fulfillment once a year for full wall-to-wall inventories. Annual counts let shrinkage and bin misplacements compound unnoticed for months.
- Executing physical cycle counts while receiving docks and picking waves stay active without transaction cutoffs either double-counts staged goods or drops picked items, corrupting system inventory. Pause movement in the counted zone or reconcile open pick-and-putaway receipts against the count timestamp.
- Relying solely on one annual full-warehouse count lets mis-picks and shrinkage accumulate silently for months until oversold orders spike; run continuous ABC cycle counts monthly on highest-velocity SKUs.
- Include supplier minimum order quantities and pallet-size rounding inside working-capital forecasts before launching new SKUs. Modeling single-unit replenishment hides large upfront cash tie-ups.
- Accepting steep supplier unit-price discounts tied to oversized minimum order quantities fills warehouse shelves with slow-moving inventory and starves working capital. Model carrying cost, storage fees, and shelf-life obsolescence before signing bulk-volume purchase commitments.
- Allowing warehouse pickers to grab newest accessible cartons instead of earliest-expiry lots strands aging stock at rear shelves until spoiled. Enforce lot-tracked FEFO pick lists across dated SKUs.
- Subtract confirmed open purchase orders in transit when computing reorder triggers so teams neither double-order delayed shipments nor pause reorders blindly until shelves hit zero. Blind on-hand formulas cause oscillating gluts and shortages.
- Waiting for year-end physical inventory lets system counts drift far from actual bin quantities across high-velocity SKUs. Run rotating blind cycle counts weekly prioritizing fast-moving items.
- Using static year-round reorder points based on trailing average sales depletes warehouse stock ahead of predictable holiday or promotional surges. Recalculate dynamic safety stock using seasonal demand forecasts and supplier lead-time variance ahead of peak windows.
- Scanning visibly damaged inbound pallets directly into sellable pickable bins lets defective units ship straight to customers and drives return surges. Route suspect receipts immediately into a locked quarantine location pending quality inspection and supplier claims.
- Sizing reorder points from average supplier lead time without factoring variance causes recurring stockouts during seasonal congestion; compute safety stock from both demand and lead-time standard deviation and review thresholds quarterly.
- Calculating reorder points solely from mean supplier lead time ignores tail variance and triggers stockouts during seasonal congestion. Include lead-time standard deviation in safety stock sizing.
- Accepting inbound pallet deliveries purely off printed packing slips hides short-shipped units until order picking fails weeks later. Count received cartons independently against purchase orders before booking stock.

- Compute safety stock using both demand standard deviation and supplier lead-time standard deviation under the square root (`Z * sqrt(LT * sigma_d^2 + d^2 * sigma_LT^2)`) in matching time units; ignoring lead-time variance under-buffers unreliable suppliers and triggers stockouts.
- When multiple sales channels share one unpartitioned SKU pool via delayed batch inventory syncs, simultaneous promotional bursts oversell physical stock across storefronts and force costly cancellations; enforce atomic reservation holds or dedicated channel safety allocations with low-stock auto-throttles.
