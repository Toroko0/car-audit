---
id: operations-and-logistics/supply-and-delivery/cross-border-freight-customs-and-incoterms
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: ["freight", "customs", "incoterms", "tariffs", "demurrage"]
file_types: ["*.md", "*.pdf", "*.csv", "*.xlsx", "*freight*", "*customs*", "*incoterm*", "*shipment*"]
---
# Domain Playbook: Cross-Border Freight, Customs & Incoterms

*Covers: Incoterms 2020 risk/cost transfer boundaries (EXW/FOB/CIF/DDP), HS tariff classification and rules-of-origin certificates, commercial invoice and packing list reconciliation, bonded-warehouse and demurrage/detention fee clocks, customs broker power-of-attorney readiness, restricted/dual-use export screening, and multi-leg port-congestion buffers.*

## Map
- **Scope Boundary**: Operational cross-border shipment planning and customs readiness review only—never replaces licensed customs brokers, trade-compliance attorneys, or dangerous-goods certification officers.
- **Commercial Terms & Ownership**: Incoterms 2020 rule *plus named place* (`FOB Shanghai`, `DDP Austin`), exact point where risk of loss and insurance shift from seller to buyer, importer-of-record (`IOR`) entity, and duty/VAT payer.
- **Documentation Packet**: Commercial invoice, packing list, bill of lading/air waybill, Harmonized System (`HS`) 6–10 digit codes, country-of-origin certificates, preferential trade-agreement forms, and fumigation/wood-packaging (`ISPM-15`) marks.
- **Cost & Clock Exposure**: Ocean/air transit lead time *plus* customs-clearance hold buffer, free-time days at destination port/terminal, daily demurrage/detention escalation tiers, chassis fees, and currency/FX exposure on landed cost.
- **Compliance & Screening**: Denied-party screening, dual-use/export-control classification, lithium-battery/hazmat declarations (`DG`), and product-safety import certifications (`CE`, `FCC`, `UL`, phytosanitary, or food-contact).

## Simulate
1. **Ambiguous Incoterm With Uninsured Loss Mid-Transit**:
   - Book an ocean shipment quoting bare "FOB" without a named port or cargo insurance rider. A container suffers water damage before clearing origin terminal handling; seller claims risk transferred at factory gate while buyer refuses to pay, locking both parties in dispute.
2. **HS Code Misclassification & Retroactive Duty Audit**:
   - Copy the supplier's generic 4-digit HS code onto the commercial invoice to speed up booking. Destination customs reclassifies the product into a higher-tariff or anti-dumping category, holding the shipment and assessing retroactive duties plus penalties across prior entries.
3. **Free-Time Demurrage Spiral During Port Hold**:
   - Ship a container arriving Friday evening before a holiday week with an outdated customs-broker power of attorney (`POA`) and mismatched SKU counts between invoice and packing list. Customs flags a manual inspection, free days expire, and storage/detention fees surpass product margin.
4. **DDP Surprise Tax Registration & Importer-of-Record Trap**:
   - Agree to ship `DDP` (Delivered Duty Paid) into a foreign country where the seller has no local tax registration or fiscal representative. Cargo stops dead at the border because neither party can legally act as importer of record to reclaim import VAT.

## Line-Level & Implementation Checks
- **Incoterms 2020 Precision**: Verify every PO and quote states the exact 3-letter rule, edition year (`Incoterms 2020`), and specific named terminal/place—and confirms buyer/seller insurance coverage bridges the transfer boundary cleanly.
- **Invoice ↔ Packing List ↔ B/L Parity**: Confirm carton counts, gross/net weights, currency, unit values, SKU descriptions, and declared HS codes match identically across the commercial invoice, packing list, and bill of lading before vessel departure.
- **Pre-Arrival Broker & Compliance Gate**: Confirm active customs-broker POA, continuous or single-entry bond, restricted-party screening pass, and required import certificates are locked *before* freight leaves the origin factory.
- **Demurrage & Detention Free-Time Buffer**: Document destination free days, weekend/holiday clock rules, drayage appointment lead times, and pre-negotiated container-return depot terms before cargo reaches port.

## Verification Commands
```bash
# Scan shipment specs, freight manifests, and customs checklists for ambiguous Incoterms or TBD codes
rg -ni "(TBD|TODO|hs code\?|exw\s*$|fob\s*$|cif\s*$|ddp\s*$|poa pending|tbd port)" *freight* *customs* *incoterm* *shipment* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Bare Incoterm without named place** | PO reads "FOB" or "CIF" with no city/port | Unclear liability handoff triggers uninsured loss disputes at terminals |
| **Invoice / packing-list mismatch** | Weights, carton counts, or values differ across docs | Customs triggers manual exam hold, demurrage fees, and missed launch dates |
| **Using supplier-guessed HS codes** | Generic or inaccurate tariff code copied unchecked | Seized cargo, unexpected anti-dumping duties, and multi-year audit penalties |
| **Expired broker POA or bond** | Paperwork checked only at arrival notice | Free-time clock burns daily while container sits stranded on the terminal |
| **EXW assumed to handle export clearance** | Seller refuses to file origin export declaration | Buyer lacks legal standing in origin country to clear outbound customs |
| **Hidden destination port/chassis fees** | Landed-cost budget uses ocean freight quote only | Post-arrival invoices inflate unit cost 25–60% past planned margin |

## Edge Cases
- **Wood-Pallet ISPM-15 Rejection**: Non-heat-treated or unstamped wooden pallets/crates trigger immediate quarantine, re-export, or costly fumigation at destination ports; require legible `ISPM-15` stamps on all solid-wood packaging before sealing.
- **First-Time Consignee "Sample" Declared at Zero Value**: Marking commercial prototypes or production samples as `$0.00 / No Commercial Value` causes customs valuation holds; declare fair customs value with an explicit "for customs purposes only" note.
- **Split-Shipments Breaking Preferential Origin Rules**: Transshipping goods through a third-country hub for consolidation can forfeit free-trade-agreement duty exemptions if the cargo leaves customs control or fails direct-consignment documentation.
- **Battery / Hazmat Misdeclaration in Consolidated LCL**: A single unflagged lithium-ion cell inside a mixed consolidation stops the entire shared container and triggers carrier hazmat fines; audit every SKU for UN/SDS codes pre-booking.

## Personas
- **Supply Chain / Logistics Manager**: Needs exact landed-cost math, buffer-adjusted transit schedules, clear Incoterms risk boundaries, and zero surprise demurrage bills.
- **Customs Broker / Trade Compliance Officer**: Needs consistent HS codes, verified origin certificates, matching shipping documents, active POA, and pre-arrival electronic filing packets.
- **Finance / Margin Owner**: Needs predictable duty/VAT recovery rules, freight-plus-accessorial accruals, and clear importer-of-record tax accountability.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When cross-border purchase orders specify bare Incoterms (`FOB`, `CIF`, `DDP`) without a named place, edition year, or importer-of-record registration, cargo stalls at destination customs or suffers uninsured handoff disputes; always pair the Incoterms 2020 code with an exact named location, insured risk boundary, and verified local IOR entity.
- When commercial invoices, packing lists, and bills of lading carry mismatched weights, carton counts, or generic supplier-supplied HS tariff codes, customs flags manual holds that burn free days into compounding demurrage and detention penalties; reconcile all three documents and verify HS codes pre-departure.
- When first-time shipments declare commercial prototypes or warranty replacements at `$0.00` or overlook `ISPM-15` wood-pallet stamps, destination authorities halt clearance for valuation review or quarantine; declare fair customs value and verify stamped heat-treated packaging prior to container sealing.
- When teams agree to `EXW` (Ex Works) for outbound exports or `DDP` into jurisdictions where they hold no tax registration, the responsible party lacks legal standing to file export/import declarations or reclaim VAT; match Incoterms strictly to entities licensed to clear both sides of the border.
- When freight budgets quote ocean or air base rates while omitting destination terminal handling charges (`THC`), chassis split fees, and bonded inspection escorts, realized landed cost spikes unexpectedly and triggers invoice disputes; build an all-in port-to-door accessorial matrix into every lane quote before purchase order approval.
