---
id: physical-world/home-and-maintenance/emergency-preparedness-and-go-bags
pillar: physical-world
subdomain: home-and-maintenance
tags: [emergency-prep, go-bag, disaster-planning, water-storage, evacuation]
file_types: ["*.csv", "*.md", "*gobag*", "*emergency*", "*checklist*"]
risk_domain: life-safety
---

# Domain Playbook: Emergency Preparedness & Go-Bags

*Covers: 72-hour to 14-day shelter-in-place and evacuation kits, potable water and calorie math, pack weight ergonomics, medical/document redundancy, off-grid comms, and family rally plans.*

## Map
- **Scope Boundary**: Logistics and kit-readiness audit only—never replaces local emergency management directives or a licensed physician (MD/DO) for prescription medications and medical devices.
- **Tiered Readiness Layers**: Everyday carry (EDC) -> vehicle kit -> 72-hr grab-and-go bag (`by exit door`) -> 14-day home shelter-in-place cache.
- **Water, Food & Sanitation**: Potable water reserves, hollow-fiber filter (`0.1 micron`) + purification tablets, no-cook/low-water high-calorie rations, and waste/hygiene bags.
- **Medical, Rx & Document Vault**: 7–14 day prescription rotation, trauma/first-aid kit, N95/P100 masks, waterproof ID/insurance copies, and small-denomination cash.
- **Power, Light & Off-Grid Comms**: Hand-crank/NOAA weather radio, headlamps (hands-free), power banks (`20,000 mAh`), offline maps, and laminated out-of-area contact card.
- **Home Utility & Rally Protocol**: Gas/water/breaker shutoff tool (`4-in-1` wrench at meter), neighborhood + regional rally points, and pet/child carrier assignments.

## Simulate
1. **Water & Pack Weight Physics Check**:
   - Minimum survival water: `4 L` (`~1 gal`) per person per day (`2 L` drinking + `2 L` hygiene/basic cooking) + `1–2 L/day` per medium dog. A family of 4 sheltering 72 hours needs `~48–60 L` (`~50–60 kg`!) — impossible to carry on foot in go-bags!
   - Go-bag weight limit: keep wearable evacuation pack `<= 15–20%` of carrier body weight (typically `<= 9–12 kg` for healthy adults, `<= 4–5 kg` for kids). Carry `2 L` water per person + `0.1-micron` filter + purification tabs in the go-bag; keep bulky `60+ L` jerrycans in the home shelter cache.
2. **10-Minute Wildfire / Flash-Flood Evacuation Drill**:
   - Start timer in dark/smoke with power cut: can household grab go-bags, prescriptions, laptops/drives, pets (into carriers!), and exit driveway within `10 min`? Flag any kit buried in rear attic, unlabeled totes, or needing manual phone-battery hunting.
3. **6-Month Expiration & Battery Self-Discharge Audit**:
   - Alkaline AA cells leak potassium hydroxide inside flashlights/radios within 18 months, destroying contacts; lithium-ion power banks drop to 0% or puff in `55°C` car trunks. Verify lithium primary AA/CR123 cells (`10-yr` shelf life, `-40°C to +60°C`) and semi-annual daylight-saving rotation date for food/Rx/power banks.
4. **Cell-Tower Outage Comms Simulation**:
   - Assume local cell towers fail or congest for 48 hours and family members are separated at work/school. Without pre-agreed physical meeting points (local corner + regional relative's home) and printed phone numbers (nobody memorizes numbers anymore!), family cannot reunite.

## Line-Level & Implementation Checks
- **Pack Weight & Water-Volume Sum**: Sum item weights (`kg`) in each wearable go-bag row; flag any adult pack `>12 kg` (`>20%` body weight) or child pack `>5 kg`, and verify home cache holds `>= 4 L/person/day`.
- **Expiration & Battery Chemistry Line**: Every food, Rx, water-tablet, and battery line must list an expiry date and chemistry (`Lithium primary` for long-term lights/radios—flag alkaline cells stored inside devices).
- **Document & Cash Redundancy**: Verify waterproof physical copies of IDs, insurance, Rx list, out-of-area phone numbers, and small-bill cash (`$1/$5/$20`) are listed in the grab-bag manifest.
- **Shutoff & PPE Step**: Confirm N95/P100 masks, headlamps, and gas/water shutoff wrench (`gas shutoff ONLY if smell/leak`) are explicitly staged.

## Verification Commands
```bash
# Check go-bag/emergency CSVs for missing weights, quantities, or expiry dates
rg -n "(TBD|TODO|PLACEHOLDER|\[ \])" *gobag* *emergency* *checklist* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*gobag*.csv')+glob.glob('*emergency*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Overstuffed 25 kg tactical go-bag** | Packing cast-iron pans, axes, and 10 L water | Carrier cannot walk 2 km or climb stairs without knee/back injury; bag left behind |
| **Freeze-dried food without stove/fuel/water** | Camping meals tossed in evacuation kit | Unusable cold crunch if fire/wind bans stoves or potable water runs short |
| **Alkaline batteries stored inside flashlights** | Left untouched for 2+ years | Corroded battery acid fuses springs, rendering emergency lights dead on crisis night |
| **Zero current prescriptions or glasses** | Relying on local pharmacy during disaster | Pharmacies close or lose power/POS; 3+ days without insulin/inhalers/contacts turns critical |
| **Digital-only IDs & phone-saved contacts** | Dead smartphone or wet screen | Cannot prove identity/insurance at shelter or call relatives from borrowed phone |
| **Gas shutoff wrench missing / wrong assumption** | Shutting off natural gas automatically | Shutting gas unnecessarily requires utility technician relight wait of 5–14 days (`shut off ONLY if smell/leak/damage`) |
| **Unpracticed pet evacuation carrier plan** | Cat hides under bed during smoke alarm | Caregiver delays evacuation 20+ min searching or risks smoke inhalation |

## Edge Cases
- **Infant, Elderly & Medical-Device Dependencies**: Formula + sterile water, adult diapers, CPAP/oxygen concentrator battery runtime (`Wh` math!), and insulin cold-pack (`FRIO`/insulated cooler) require dedicated sub-kits.
- **High-Rise Apartment Evacuation**: Elevators shut down during fire/quakes; heavy rolling suitcases jam narrow stairwells — require backpack-only evacuation kits + N95 smoke masks + glowsticks.
- **Vehicle Trunk Thermal Extremes**: Summer trunks hit `65°C+`, ruining medications, inflating pressurized cans, and degrading Li-ion banks; store heat-sensitive items in indoor hallway bag, keeping rugged tools/blankets/water pouches in car.
- **Cashless POS Collapse**: Regional grid outage kills credit/debit networks; keep `$200–$500` in `$1/$5/$20` bills (`ATMs and gas stations cannot make change for $100s`).

## Personas
- **Urban Apartment Renter**: Needs compact closet go-bag (`<= 9 kg`), N95 dust/smoke masks, water filter, and stair-friendly hands-free headlamp.
- **Suburban Family With Kids & Pets**: Needs color-coded bags per person, comfort items/snacks for kids, extra pet leash/carrier staging near door, and clear school-pickup authorization.
- **Medically Dependent Household**: Needs `14–30 day` overlapping Rx buffer, backup LiFePO4 medical battery bank (`>= 500 Wh`), and laminated allergy/med list.
- **Wildfire / Earthquake / Hurricane Corridor Resident**: Needs 10-minute vehicle load list, physical local paper evacuation maps, N95s/goggles, and waterproof roof/window tarps at home.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always separate the walkable go-bag (<= 10 kg, 2 L water + filter, meds, documents, cash) from the stay-at-home water/food cache (60+ L), and keep a dedicated shutoff wrench tethered directly to the gas meter only for confirmed leaks.
- **Emergency Go-Bag Stored Without Semi-Annual Battery and Water Rotation**: Packing an emergency go-bag once and leaving it untouched for years results in corroded alkaline batteries, expired medications, and degraded water seals during an actual evacuation. Schedule a semi-annual rotation reminder to test electronics and replace perishables.
- **Emergency Go-Bag Lacks Small-Denomination Cash for Grid Outages**: Relying solely on credit cards or mobile payments during regional power or telecom outages leaves evacuees unable to buy fuel, water, or food. Keep small-denomination cash bills in the emergency go-bag.
- **Emergency Go-Bag Lacks Waterproof Paper Copies of Critical IDs**: Relying solely on cloud-stored IDs and insurance policies fails when cell networks are down or phones lose battery during disasters. Store laminated or waterproof-pouch paper copies of IDs, insurance, and emergency contacts in the go-bag.
- **Emergency Kit Lacks Hand-Crank Radio and Paper Evacuation Map**: Depending on smartphone GPS and push alerts during widespread disasters fails when cell towers lose power or congest. Include a battery/hand-crank NOAA weather radio and a printed local evacuation map in the go-bag.
- **Emergency Go-Bags Packed With Expired Batteries and Seasonal Gear**: Sealing household emergency kits once and never auditing consumables leaves water filters, medications, spare batteries, and seasonal clothing unusable when an evacuation occurs. Schedule a semiannual daylight-saving inspection to rotate water, food, prescriptions, and weather-appropriate layers.
- **Emergency Go-Bags With Expired Meds and Dead Batteries**: Packing an emergency go-bag once and ignoring it for years leaves households with leaked batteries, expired medications, and outdated documents during an evacuation. Rotate perishables, batteries, and copies of IDs every 6 months.
- **Emergency Water Storage Contamination Expiration Omission**: Storing emergency drinking water in unsealed plastic containers without rotation schedules or purification treatment permits bacterial growth. Rotate stored emergency water every six months and treat with food-grade water disinfectants.
- **Emergency Go-Bag With Unrotated Batteries and Docs**: When an emergency go-bag is packed once and never audited, alkaline batteries leak, medications expire, and laminated ID/insurance copies go stale; schedule a semi-annual daylight-saving rotation check.
- Leaving alkaline cells seated inside rarely used emergency flashlights for years allows electrolyte corrosion to fuse battery caps shut and destroy contacts before an outage hits. Store fresh batteries sealed separately alongside devices and check expiration dates semiannually.
- Discovering the main water, gas, or electrical shutoff valves only during an active leak or outage wastes critical minutes and multiplies property damage. Tag every shutoff valve clearly with bright durable labels, keep a matching wrench strapped beside the gas shutoff, and walk every household member through its location.

