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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify passport validity against `return_date + 6 months` AND check transit-country visa rules before purchasing non-refundable flights.
- Keep 100% of prescription meds (in original labeled bottles), travel documents, spare lithium batteries (`<= 100 Wh`), and 48h clothes in carry-on only.
- **International Itinerary Ignoring Six-Month Passport Rule**: When international travel planning checks only visa exemptions without verifying that passports have at least six months of validity beyond return dates, airlines deny boarding at check-in; verify 6-month passport validity 90 days ahead.
- **Six-Month Passport Validity Rule Causing Denied Boarding**: Booking international travel on a passport with less than 6 months of remaining validity past the return date causes airlines to deny boarding at check-in. Audit passport expiration dates at least 90 days before international trips.
- Confirm at booking time whether connecting international arrivals require claiming and re-checking luggage through customs before the domestic leg. Assuming bags transfer straight through misses tight drop cutoffs.
- Purchasing multi-leg flights purely on lowest fare overlooks countries requiring airport transit visas even for short airside connections. Verify transit entry requirements for every passport holder before ticketing.
- Turning on mobile data abroad before checking carrier day-pass rates lets background photo syncs rack up steep roaming bills overnight. Enable carrier spend caps or pre-load local eSIM plans before takeoff.
- Placing identification only on external handle tags leaves airlines unable to trace bags after conveyor belts snap the strap. Tuck a duplicate itinerary and contact card inside the top inner pocket of every checked bag.
- Carrying only a passive pin adapter for single-voltage appliances such as hair dryers or legacy chargers causes tripped breakers or melted electronics abroad; verify dual-voltage 100-240V ratings on every device label before packing.
- Checking only passport expiration date without verifying the destination six-month remaining-validity rule results in denied boarding at departure; audit every traveler passport against destination validity thresholds before booking non-refundable fares.
- Checking only passport expiration against return dates misses destination rules requiring three to six months of remaining validity beyond departure. Verify destination validity rules before purchasing non-refundable tickets.
- Checking daily prescriptions, chargers, key documents, and every change of clothes leaves travelers stranded whenever airlines misroute checked luggage during tight connections. Pack one full outfit change, all medications, chargers, and irreplaceable documents strictly inside the personal carry-on bag.
- Keep essential prescriptions inside original labeled bottles packed exclusively in carry-on luggage along with physician letters for controlled items abroad. Checked-bag loss leaves travelers without vital daily medication.
- Packing prescription medications, power adapters, laptops, or presentation materials inside checked luggage exposes travelers to complete disruption on delayed bags and violates lithium battery airline rules. Keep essential medications, documents, and batteries exclusively inside personal carry-on bags.
- Assuming an unexpired passport is valid for travel ignores destination countries that refuse entry when fewer than six months of validity remain beyond the return date. Audit passport expiration dates and blank visa pages at booking time, not during check-in week.
- Check every traveler's passport expiration against destination six-month validity rules and blank-page requirements at least 90 days before international booking. Airlines deny boarding automatically even when a passport technically expires after the return flight.
- Verifying only that a passport has not expired on departure day misses destination entry rules requiring three to six months of remaining validity past the return date. Audit passport validity margins and blank page counts during trip booking rather than check-in week.
- Verify both physical plug-adapter type and 100-to-240V dual-voltage ratings on every travel charger and appliance before international trips. Plugging a single-voltage hair tool or legacy adapter into 230V mains damages devices and trips hotel breakers.
- Relying on one single bank card during international travel leaves travelers stuck at hotels or transit kiosks whenever automated fraud filters freeze the card abroad. Carry at least two independent payment cards stored separately plus a small local-currency cash reserve.

- Verify at least 6 months of passport validity beyond return dates and 2 to 4 completely blank visa pages (excluding endorsement pages) for every destination and transit stop; airlines deny boarding at departure gates when entry rules fail.
- Leaving customs invoice fields at zero or nominal placeholder values for demo units and conference samples causes border holds, seizure delays, and unexpected penalty assessments at arrival. Declare accurate commercial replacement values alongside proper temporary-import classification on every packing manifest before dispatch.
- Entering a country on one passport and attempting to depart on a second passport breaks automated entry-exit matching and can trigger detention or fines. Record and present the exact same passport for both entry and exit within a single jurisdiction while checking dual-national entry mandates beforehand.
- When a traveler renews an expiring passport after an electronic travel authorization or visa has been approved against the old document number, automated border checks reject the authorization at check-in. Re-verify and re-apply linked authorizations whenever a passport number changes.
- Packing high-capacity spare lithium-ion power banks or camera batteries exceeding airline watt-hour limits leads to mandatory confiscation at security checkpoints. Verify every spare battery label against the 100 watt-hour standard and obtain explicit carrier approval before packing batteries up to 160 watt-hours in carry-on luggage.
- When international itineraries check only expiration dates while overlooking remaining blank visa pages, travelers can be denied boarding at check-in on multi-country routes; verify required contiguous blank pages per destination alongside passport validity.
- When international travelers pack snacks, herbal teas, or wooden souvenirs without verifying destination agricultural import bans, routine customs screening can confiscate items and impose immediate fines. Complete a pre-departure restricted-item check for every destination and declare all borderline food or plant goods on arrival.
- When travelers book an alternate outbound flight after a delay without notifying the original carrier, automated no-show rules cancel the entire remaining itinerary including the return leg. Always contact the airline before departure to preserve downstream segments or split bookings into separate tickets.
- Storing prescription medications in unlabeled weekly organizers by default risks confiscation or detention at international customs checkpoints that require original packaging. Keep medications in pharmacy-labeled containers with printed physician letters in carry-on luggage.
- Splitting cash below individual reporting thresholds across family members traveling together fails to bypass the combined household declaration requirement. Aggregate all currency and monetary instruments carried by the traveling party and declare whenever the combined total hits the threshold.
