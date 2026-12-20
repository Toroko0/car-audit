---
id: operations-and-logistics/events-and-travel/visa-customs-and-packing-systems
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [visas, customs, packing, compliance, border]
file_types: ["*.xlsx", "*checklist*", "*packing*", "*customs*", "*carnet*"]
---
# Domain Playbook: Visa, Customs, and Packing Systems

*Covers: Passport validity rules, visas/eTAs, commercial gear customs/carnets, medication restrictions, and modular zero-miss packing.*

## Map
- **Passport & Blank-Page Validity:** Verify `6+ months` remaining passport validity *beyond the return date* (not departure!) plus required blank visa pages (`>= 2` contiguous).
- **Entry, Transit & Citizenship Matrix:** Check visa/eTA/ETIAS requirements for *every* traveler nationality across *both* destination and transit/layover countries (even airside transit can require visas!).
- **Commercial Gear & Customs Declarations:** Confirm whether work samples, drones, radio gear, or > $10k cash/equipment require an ATA Carnet, temporary import bond, or import permit.
- **Medication & Restricted Items Audit:** Cross-check prescription stimulants, codeine/opioids, CBD, drones, and food/plant items against destination criminal bans—not just home legality.
- **Modular 3-Layer Packing Split:** Separate (1) Critical On-Person/Carry-On (docs, meds, 48h clothes, chargers, adapters), (2) Checked Gear, and (3) Consumables bought on arrival.

## Simulate
- **Passport & Visa Lead-Time Math:** Compute `Visa Processing (15–30 business days) + Courier/Biometrics (7d) + Buffer (10d) = 32–47 business days`. Flag any international trip booking non-refundable travel inside `T-45 days` before verifying passport expiry (`< 6 mo` rule) and visa appointment availability.
- **Lost-Checked-Bag 48-Hour Survival Test:** Assume checked luggage is delayed 48 hours on outbound flight: inspect the carry-on list to verify prescription meds, glasses/contacts, travel docs, presentation laptop/adapters, and 2 days of weather-appropriate attire all survive inside carry-on limits.
- **Weight & Airline-Gauge Compliance Check:** Sum carry-on weight against strictest *regional/LCC leg* (often `7 kg / 15 lb` in Europe/Asia vs. generous US mainline) and check lithium battery Wh limits (`<= 100 Wh` carry-on only, zero spare lithium batteries in checked bags!).
- **Transit-Visa & Dual-Passport Check:** Walk a traveler holding citizenship X transiting through UK/Schengen/US/Canada: verify whether switching terminals or overnighting forces landside immigration and triggers a transit visa requirement.
- **Customs Return-Reimport Proof:** For expensive cameras/laptops/prototypes leaving home country, verify serial-number list + prior ownership proof (receipt or CBP Form 4457 / ATA Carnet) so return customs doesn't tax your own gear as new imports.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Under-6-month passport trap | Passport expires in 4 months; airline check-in scans | Denied boarding at departure gate despite valid visa or visa-free status |
| Transit visa blind spot | Cheap layover routes through US, UK, or Schengen | Traveler detained or denied boarding on Leg 1 due to missing transit visa |
| Checked meds & spare batteries | Insulin, EpiPen, or power bank placed in checked bag | Airline pulls bag for lithium hazard or lost bag leaves traveler without meds |
| Unregistered commercial demo gear | 6 Pelicans of trade-show hardware flown as luggage | Customs seizes gear as undeclared commercial imports, missing trade show |
| Prescription drug illegality | Common ADHD/pain meds carried without permit | Border detention or confiscation in strict-drug jurisdictions (e.g., UAE, Japan) |
| Heavy-leg -> LCC weight clash | 14 kg carry-on passes US mainline, hits budget leg | Forced $90 gate-check at boarding; lithium gear must be unpacked in aisle |
| Missing yellow-fever / vaccine proof | Traveling from endemic zone to third country | Denied entry on arrival despite neither country being traveler's home |

## Edge Cases
- **Machine-readable damage / water stain:** Slightly torn bio page or frayed passport corner rejected by strict border officers despite valid expiry.
- **Dual-citizenship entry/exit mismatch:** Entering on Passport A and attempting to exit on Passport B causes overstay flags at exit control.
- **Drone / satellite-messenger seizure:** Carrying a Garmin inReach or DJI drone into countries prohibiting unregistered RF/GPS transmitters without prior license.
- **Plug & voltage mismatch:** Bringing 120V-only heat tools (hair dryer, soldering iron) into 230V regions fries equipment despite physical pin adapter.
- **Return duty-free liquid confiscation:** Duty-free liquids sealed in one airport get confiscated at a tight *re-screening* transfer security checkpoint.

## Personas
- **Multi-Nationality Team Traveler:** Holds non-visa-waiver passport; exposes transit visa traps, appointment backlogs, and Schengen 90/180-day math errors.
- **Hardware / AV Gear Transporter:** Travels with prototypes, wireless mics, and power banks; tests ATA Carnet rules, Wh limits, and serial registration.
- **Daily Prescription Traveler:** Carries refrigerated or controlled medications; tests original pharmacy labels, doctor letters, import permits, and carry-on-only rule.
- **Budget Multi-Carrier Hopper:** Connects from long-haul business to a strict 7 kg regional carrier; tests weight/size compliance and gate-check safety.
- **Border / Customs Inspector:** Checks intent, hotel proof, return ticket, commercial goods, and prohibited agricultural/med items under zero-discretion rules.

## Line-Level & Implementation Checks
- **Passport Return-Date + 6 Months:** Verify every traveler's `passport_expiry >= return_date + 180 days` (not departure date!) and `>= 2` contiguous blank visa pages.
- **Destination + Transit Visa Matrix:** Check entry AND airside/landside transit visa/eTA rules for *every* traveler's passport nationality across all layover countries (`>= 45 business days` lead time).
- **Carry-On-Only Criticals:** Confirm 100% of prescription meds (original pharmacy labels + destination legality check), travel docs, 48h clothes, and spare lithium batteries (`<= 100 Wh`) are assigned to carry-on—zero in checked bags.
- **Strictest-Leg Weight & Gauge:** Check carry-on weight against the strictest regional/LCC leg on the ticket (e.g., `7 kg / 15 lb`), not just the long-haul mainline leg.
- **Commercial Gear & Re-Import Proof:** Verify trade-show/AV hardware manifests list serial numbers, `ATA Carnet` or `CBP Form 4457`, and RF/drone import permits where applicable.
- **Voltage & Plug Compatibility:** Confirm heat/power tools match destination `230V/120V` rating (not just physical pin adapter).

## Verification Commands
```bash
# Flag dangerous packing assignments (meds/batteries in checked luggage) or TBD items
rg -ni "TBD|TODO|checked.*(lithium|battery|insulin|passport)" *packing* *checklist* *.md *.csv 2>/dev/null || true

# Validate traveler passport expiry >= return_date + 180 days in traveler CSV
python3 -c 'import csv,datetime as dt,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["name"] for x in r if (dt.date.fromisoformat(x["passport_expiry"])-dt.date.fromisoformat(x["return_date"])).days < 180]; print("Passport <6mo past return:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify passport validity against `return_date + 6 months` AND check transit-country visa rules before purchasing non-refundable flights.
- Keep 100% of prescription meds (in original labeled bottles), travel documents, spare lithium batteries (`<= 100 Wh`), and 48h clothes in carry-on only.
- **International Itinerary Ignoring Six-Month Passport Rule**: When international travel planning checks only visa exemptions without verifying that passports have at least six months of validity beyond return dates, airlines deny boarding at check-in; verify 6-month passport validity 90 days ahead.
- **Six-Month Passport Validity Rule Causing Denied Boarding**: Booking international travel on a passport with less than 6 months of remaining validity past the return date causes airlines to deny boarding at check-in. Audit passport expiration dates at least 90 days before international trips.
