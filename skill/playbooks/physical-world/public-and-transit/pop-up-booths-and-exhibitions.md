---
id: physical-world/public-and-transit/pop-up-booths-and-exhibitions
pillar: physical-world
subdomain: public-and-transit
tags: [pop-up-booth, trade-show, exhibition, logistics, load-in]
file_types: ["*.dwg", "*.dxf", "*.svg", "*.csv", "*booth*", "*loadin*"]
risk_domain: life-safety
---

# Domain Playbook: Pop-Up Booths & Exhibitions

*Covers: 10×10 / 10×20 booth footprints, load-in/load-out dock scheduling, show-power and internet drops, freight/drayage sizing, canopy wind ballasting, and staff fatigue.*

## Map
- **Scope Boundary**: Booth-flow and load-in audit only—never replaces the fire marshal, venue rigging engineer, or licensed electrical inspector for flame-retardant certs, overhead rigging, or power drops.
- **Booth Footprint & Sightline Zones**: Open vs walled perimeter (inline vs corner vs island), `3 m` visual hook header, demo/interaction zone, and concealed storage pocket.
- **Load-In / Load-Out Pipeline**: Freight carrier -> marshaling yard / loading dock -> service elevator/dolly route -> booth assembly -> crate storage -> teardown reverse flow.
- **Power, Lighting & Connectivity**: Venue power drop location (`back center` vs `corner`), cord tape-down / carpet channel, dedicated cellular backup vs venue Wi-Fi, and LED battery backups.
- **Transaction & Lead Capture Flow**: Demo station -> QR/badge scan -> POS/checkout -> giveaway/bag handoff without blocking the main convention aisle.
- **Outdoor / Semi-Outdoor Envelope**: Tent leg weights, sidewall wind-vent flaps, rain guttering between canopies, and ground-cord GFCI elevation.

## Simulate
1. **3-Second Aisle Hook & Open-Front Entry Test**:
   - Convention attendees walk at `1.2 m/s` and decide in `2–3 seconds`. If a `1.8 m` skirted table sits flush across the front line of a `3 × 3 m` (`10×10 ft`) booth with staff sitting behind it, passersby treat it as a barrier and walk past. Pull counter back/sideways to leave `>= 60–70%` open walk-in front.
2. **Load-In Elevator, Doorway & Crate-Weight Check**:
   - Measure largest rigid crate/road-case against venue freight elevator door (`often 105–120 cm` wide × `210 cm` tall) and standard double-door corridor turns. Verify total booth kit weight (`<= 23 kg` per checked Pelican case if flying, or single pallet `< 450 kg` for manual pallet jack).
3. **Wind Ballast & Electrical Load Math (Outdoor & Indoor)**:
   - Outdoor `3 × 3 m` (`10×10`) canopy acts as a `9 m²` kite in `40–55 km/h` gusts: cheap `5 kg` sandbags lift straight off pavement! Verify `>= 18–25 kg` (`40–55 lb`) cast-iron/concrete weight PER LEG (`72–100 kg` total) strapped cleanly to the top frame/leg, NOT dangling loosely on stakes.
   - Indoor show power: standard `5A` (`600 W`) or `15A` (`1800 W`) drop costs high drayage rates. Sum monitors (`150 W`) + LED spotlights (`100 W`) + espresso/demo machine (`1500 W`!) — a demo appliance trips a 5A drop instantly.
4. **8-Hour Standing & Under-Counter Reset Walkthrough**:
   - Trace empty shipping cases, extra brochures, coats, and water bottles. Without concealed under-table drapes or a `60 × 90 cm` back storage closet, cardboard boxes pile visibly behind the booth on Day 1.

## Line-Level & Implementation Checks
- **Inline Height & Open-Front Check**: Verify inline booth back-wall height (`<= 2.4 m`), side-wall projection (`<= 1.2 m`), and open front entry (`>= 60%` unobstructed).
- **Power Drop & Ballast Weight Math**: Sum `Demo_Appliances + Displays + Lighting` watts against ordered show drop (`5A = 600 W`, `15A = 1800 W`), and for outdoor tents verify `>= 18–25 kg/leg` rigid weights.
- **Crate Dimensions & Fire Certs**: Check road-case/crate dimensions against freight elevator doors (`<= 105 x 210 cm`), case weight (`<= 23 kg` air), and attach NFPA 701 / CPAI-84 flame certificates.
- **POS Connectivity & Fatigue Mat**: Confirm cellular hotspot backup for POS/badge scans and anti-fatigue floor mat for concrete halls.

## Verification Commands
```bash
# Check booth BOM/loadin CSVs and layout files for missing power/weight specs or placeholders
rg -n "(TBD|TODO|PLACEHOLDER|5A)" *booth* *loadin* *layout* *.svg 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*booth*.csv')+glob.glob('*loadin*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Table across front line + seated staff** | Classic defensive barrier setup | Cuts booth engagement by >50%; attendees won't step up to wake seated staff on laptops |
| **Text-heavy banner below waist height (<90 cm)** | Putting paragraphs on table skirts | Hidden by passing crowds and unread at walking speed; zero visual hook from 10 m away |
| **Undersized tent weights (<10 kg/leg) outdoors** | Afternoon wind gust at farmers/street market | Canopy flips across adjacent booths, injuring pedestrians and smashing display stock |
| **Relying on free hall Wi-Fi for live POS/demos** | 3,000 attendees saturate 2.4/5 GHz band | Live software demo freezes and credit-card readers spin forever during peak afternoon rush |
| **Union/venue freight rules ignored** | Rolling hand-cart through carpeted front lobby | Security halts load-in; forced last-minute drayage fees and missed opening hour |
| **No anti-fatigue floor mat in 10×10 concrete hall** | Standing 9 hr/day on bare concrete | Staff feet/knees lock up by Day 2 afternoon, killing booth energy and hospitality |
| **Dead-battery badge scanner / POS at 15:00** | Ordered booth without power drop | No AC trickle charge; team loses afternoon leads and cannot take card payments |

## Edge Cases
- **Inline Booth Height & Line-of-Sight Rules**: Most trade shows cap inline `10×10` booth walls/signs at `2.4 m` (`8 ft`) and prohibit solid side walls extending past `1.2 m` (`4 ft`) from the back drape (`line-of-sight rule`); violating this forces teardown by show floor marshal.
- **Fire-Retardant Fabric Certificate (NFPA 701 / CPAI-84)**: Non-certified drapes, wood props, or foam backdrops fail pre-show fire marshal inspection and get stripped on the spot.
- **Teardown Rush & Missing Case Labels**: At 17:00 closing bell, venue aisles flood with crates; unlabeled loose cables and unnumbered totes get lost in marshaling yards.
- **Outdoor Asphalt Heat & Rain Runoff**: Blacktop reaches `55°C+` (melting chocolate/candles/adhesives); low canopy valleys pool rainwater until aluminum struts snap (`>40 kg` water pocket).

## Personas
- **Solo Startup Founder at 3-Day Conference**: Needs 1-person `<= 25 min` tool-free pop-up frame fitting in 1 checked hard case (`<= 23 kg`), dual-battery POS/hotspot, and high-visibility 3-word header.
- **Artisan / Retail Vendor at Outdoor Market**: Needs `20 kg/leg` cast weights, wind-vented canopy, shaded heat-sensitive stock bin, and `2-min` cash/tap checkout flow.
- **Hardware / Robotics Exhibitor**: Needs verified `20A` dedicated drop, locked hard-case charging overnight, physical safety barrier (`1 m`) around moving parts, and spare parts kit.
- **Experiential Brand Team (10×20 Island)**: Needs 2-sided traffic throughput, concealed `1.2 × 1.5 m` coat/box closet, and timed break rotation for 4 staffers.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify venue line-of-sight height limits (typically 2.4 m back / 1.2 m side projection for inline booths) and carry NFPA 701 fire-retardant certificates for every fabric banner to avoid forced teardown.
- **Exhibition Pop-Up Booth Electrical Power Overload**: Connecting high-draw exhibition booth AV gear and lighting to a single 15-amp circuit breaker trips venue power during peak show hours. Calculate total booth wattage and request dedicated 20-amp circuits.
- **Exposed Exhibition Booth Floor Cables Creating Trip Hazards**: Running power or Ethernet cables across exhibition booth walkways without beveled cable ramps violates venue safety codes and creates trip hazards. Secure all floor runs with high-visibility cable covers or request overhead power drops.
- **Exhibition Booth Omitting Cord Covers and Cellular Backup**: When a trade-show booth runs power cables across walkways without bevelled cord covers or relies solely on venue Wi-Fi for live demos, trip hazards and congested networks ruin demos; tape cord covers down and bring a cellular hotspot.
- Position booth monitors perpendicular to primary aisle skylights or ceiling floods and pack matte anti-glare hoods for trade-show setups. Direct overhead glare washes out screen contrast from passing aisles and reduces booth stop rates.
- Printing signup QR codes low along hanging table cloths hides them behind walking crowds and forces awkward crouching to scan. Mount large high-contrast QR signage near chest-to-eye height.
- Relying strictly on congested free convention-hall Wi-Fi causes point-of-sale terminals and lead-scanner apps to stall right when peak foot traffic hits the booth. Pack a dedicated dual-SIM cellular hotspot with an offline-queueing POS reader mode tested before doors open.
- Cramming extra display tables into a pop-up booth until aisle clearance drops below 915 mm blocks wheelchair turning and creates bottlenecks during peak crowd surges. Maintain ADA-compliant clear path widths and place lead-capture stations off the main circulation spine.
- Carry a dedicated cellular hotspot and offline fallback form inside event booth kits rather than trusting crowded conference hall Wi-Fi. Dead exhibitor networks halt badge scanning and payment terminals right during peak foot traffic.
- Position demo tables and giveaway bowls slightly inside the booth footprint along one flank to invite open walk-in entry rather than building a barrier table straight along the aisle edge. Barrier tables subtly block casual visitor engagement.
- Capturing trade-show leads strictly on live cloud web forms fails during congested conference Wi-Fi spikes and loses qualified contacts. Use offline-capable capture apps synced later plus a printed QR backup.
- Relying on exhibition-hall wall outlets to reach demo tables without packing rated heavy-duty extension cords and floor cable covers creates tripping hazards or dead monitors on show morning; measure run length and pack taped cable ramps.
- Collecting trade-show contacts solely in paper fishbowls creates messy transcription delays after the event cools off; display a high-contrast QR lead form at eye height backed by a quick offline business-card scan option.
- Leaving unpacked shipping cartons scattered beneath booth tables makes small exhibitions look chaotic and creates trip hazards for staff moving sideways. Use draped table skirts and consolidated rear bins.
- Ordering live demo displays for trade-show booths without confirming floor power locations and cable-cover ramps leaves exposed tripping hazards across aisle entrances or forces last-minute dead displays. Request venue power plans early and secure taped cable protectors in setup kits.
- Plugging lighting rigs, steamers, and payment terminals into daisy-chained strips risks tripped breakers and fire-marshal shutdowns during peak trade show traffic. Tally total wattage and order rated venue power drops upfront.
- Zipped vinyl canopy sidewalls combined with a nearby portable generator trap carbon monoxide inside occupied booths. Maintain at least 20 feet of clearance from combustion exhaust, face outlets away from sidewalls, and keep battery-powered CO detectors active.
- Installing fabric banners, drapes, or canopy sidewalls indoors without flame-retardant certification triggers immediate fire-marshal takedown during load-in. Verify materials meet local venue fire codes and keep the printed certification tag inside the booth binder.
- Placing freestanding display racks or stanchions inside a compact booth footprint that narrow the entry path below 36 inches blocks wheelchair access and fails venue fire-marshal inspections. Measure minimum clear turning radius and aisle width on the floor plan prior to freight shipment.
- Evaluating exhibition staff purely on total badge scans rewards interrupting passersby for low-intent scans and exhausts booth personnel without creating real pipeline. Track qualified problem conversations and next-step notes instead of raw scan volume.
- Connecting outdoor pop-up booth lighting or payment equipment directly to standard extension cords defaults wet-weather setups to shock hazards. Require rated outdoor cords and ground-fault circuit interrupter protection on every temporary exterior power drop.
- Delaying booth disassembly until after the exhibition hall freight marshaling window closes leaves crates uncollected on the floor and incurs mandatory forced-freight carrier fees. Schedule dedicated teardown staff and complete pallet labeling before the posted dock cutoff.
- Shipping displays inside oversized rigid cases that exceed service corridor width or turning clearance delays setup and violates fire-lane rules during move-in. Confirm freight door heights, aisle widths, and pallet limits before packing exhibition hardware.
- When an exhibitor hangs decorative fabrics or printed backdrops without certified flame-resistance tags, fire marshals can order immediate removal before doors open. Carry manufacturer fire-rating certificates for every textile and canopy panel and verify venue compliance specifications prior to shipping.
- Starting booth breakdown before the aisle closes blocks foot traffic and risks venue penalties. Stage empty crates off-floor and begin packing only after the official floor-clear announcement is issued.
- Relying on default venue wall outlets without reserving a dedicated load circuit causes exhibitors to daisy-chain power strips across walkways, tripping breakers and creating trip hazards. Pre-order rated single-drop floor power and tape all cable crossings flat before doors open.
- Shipping crated booth walls without confirming exact loading-dock door, freight-elevator height, and weight-limit clearances forces costly curb-side repacking or missed setup slots. Verify every interior bottleneck dimension against the crated footprint before dispatch.
