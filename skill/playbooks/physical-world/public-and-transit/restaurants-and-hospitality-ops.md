---
id: physical-world/public-and-transit/restaurants-and-hospitality-ops
pillar: physical-world
subdomain: public-and-transit
tags: [restaurant, hospitality, kitchen-flow, seating, acoustics]
file_types: ["*.dwg", "*.dxf", "*.svg", "*floorplan*", "*kitchen*"]
risk_domain: life-safety
---

# Domain Playbook: Restaurants & Hospitality Ops

*Covers: Front-of-house seating density, FOH/BOH pass-through and dish-pit separation, delivery/takeout staging, service-station proximity, acoustic dBA control, and restroom queuing.*

## Map
- **Scope Boundary**: Floor-flow and prep-ops audit only—never replaces the local health inspector, AHJ, or fire marshal for food-safety code, Type I hood suppression, or egress signoff.
- **FOH Arrival & Waiting Zone**: Host stand, weather vestibule, wait bench, and separate third-party courier/takeout pickup rack outside dining sightlines.
- **Dining Matrix & Service Aisles**: 2-top/4-top flexible tables, banquettes, server stations (water/silverware/POS), and ADA table distribution (`>= 5%`).
- **The Pass & Kitchen Line**: Expo window, hot line, cold garde-manger, prep sink, walk-in cooler/dry storage path, and grease-trap cleanout access.
- **Dish-Pit Return Loop**: Dirty-bus tub drop -> scrape/trash -> pre-rinse -> commercial dishmachine -> clean rack cooling -> expo restock (strictly one-way dirty-to-clean separation).
- **Restroom & Acoustic Envelope**: Restroom corridor buffered from dining tables, ceiling/wall acoustic absorption, and exhaust air balance (`slightly negative` kitchen vs FOH).

## Simulate
1. **Friday 19:30 Peak FOH/BOH Collision Walkthrough**:
   - Trace simultaneous movements: (a) server carrying 4 hot plates out of expo, (b) busser carrying `18 kg` dirty tub to dish pit, (c) courier entering for pickup, (d) diner stepping backward from chair to visit restroom.
   - Verify primary server aisles are `>= 105–120 cm` (`42–48 in`) and chair-to-chair back-to-back clearance is `>= 45 cm` (`18 in`) for seated diners + `>= 90 cm` (`36 in`) for server pass-through.
2. **Table-Turn & Seating Yield vs Kitchen Ticket Capacity**:
   - Calculate max seats (`S`) and average dwell (`D`, e.g., `60 min`). Peak kitchen throughput = `S / D` covers/min (`× 1.3` apps/mains). If a 90-seat dining room dumps 45 tickets in 10 minutes onto a 4-burner line with 2 fryers, ticket times explode past `35 min` regardless of FOH efficiency.
3. **Acoustic Reverberation & Speech Intelligibility Check**:
   - Concrete floor + gypsum walls + bare wood tables yield `>82 dBA` at 80% occupancy, forcing diners to shout (Lombard effect) and driving staff hearing fatigue. Verify ceiling cloud absorption (`NRC >= 0.75` covering `>= 30–40%` of ceiling area) to hold peak conversation below `72–75 dBA`.
4. **Delivery Courier & Restroom Queue Buffer**:
   - Simulate 6 couriers arriving simultaneously during rain. If they crowd the host stand or block the main FOH aisle, diners experience hostile friction; verify dedicated side pickup window or vestibule shelf (`>= 1.5 × 2.0 m`).

## Line-Level & Implementation Checks
- **Aisle & Chair-Clearance Tolerances**: Verify primary server aisles (`>= 105–120 cm`), hot-line rear aisle (`>= 120 cm`), chair-to-chair clearance (`>= 45 cm` seated + `>= 90 cm` pass-through), and `<= 6 mm` floor thresholds.
- **Dirty-vs-Clean Loop Separation**: Confirm dirty bus-tub drop never crosses the clean expo pass and BOH doors have two-way viewing windows.
- **Acoustic & HVAC Balance**: Verify `NRC >= 0.75` absorption over `>= 30%` of ceiling (`<= 75 dBA` peak) and slightly negative kitchen exhaust pressure vs. FOH.
- **Courier & Restroom Buffering**: Check dedicated courier pickup shelf (`>= 1.5 x 2.0 m`) outside dining sightlines and restroom vestibule privacy baffle.

## Verification Commands
```bash
# Check restaurant/kitchen floorplans for unresolved placeholders or tight pinch aisles
rg -n "(TBD|TODO|PLACEHOLDER)" *layout* *floorplan* *kitchen* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Dirty dish drop crosses clean expo pass** | Narrow single-door kitchen entrance | Server collisions spill hot soup onto bus tubs and contaminate clean plates |
| **Delivery couriers bottleneck host stand** | App orders staged behind main POS | Seated guests feel rushed; incoming diners cannot reach host to check in |
| **Zero acoustic treatment in industrial room** | Exposed brick, concrete, and open ceiling | Sound hits `>84 dBA`; couples leave early and older guests cannot hear across 75 cm table |
| **Fixed 4-top booths for 2-top heavy crowd** | Rigid furniture bolted to floor | 50% of booth capacity sits empty during weekday dinner peaks (`2-tops` eating 4-top space) |
| **Positive-pressure kitchen / weak makeup air** | Undersized hood or open BOH door | Fryer grease and grill smoke drift into dining room and cling to guest coats |
| **Restroom door opening straight into dining** | Zero privacy vestibule or sightline baffle | Toilet flush noise and queue linger 1 m from prime dinner tables |
| **POS terminal blocking pass or server station** | Mounted on narrow `90 cm` pinch aisle | Servers queuing to ring in tickets block all hot food leaving the kitchen |

## Edge Cases
- **Patio Service Door Without Air Curtain / Vestibule**: Opening patio door on windy or humid nights dumps conditioned air, admits flies, and throws HVAC into continuous run.
- **Allergen / Gluten-Free Prep Separation**: Shared fryer or overhead flour storage above prep station triggers cross-contamination even when line cooks follow recipes.
- **Walk-In Cooler Door & Grease Interceptor Placement**: Walk-in hinged right behind the hot fryer overheats compressor coils; indoor floor grease traps without direct hose access foul the entire BOH during cleanouts.
- **Cashless / QR Menu Dead Zones**: Thick brick walls kill cellular signal, stranding guests who cannot load menus or split bills unless guest Wi-Fi reaches every booth corner.

## Personas
- **Line Cook / Expo**: Needs clear `120 cm` aisle behind hot line, zero cross-traffic from bussers, and reachable backup pans without leaving station.
- **Server Carrying Heavy Tray**: Needs push-plate or automatic BOH doors with viewing windows (`both directions`), level floor thresholds (`<= 6 mm`), and server stations within `8 m` of every table.
- **Date-Night / Hard-of-Hearing Diner**: Needs `<= 72 dBA` acoustic comfort, dimmable warm lighting (`2400–2700K`), and privacy from restroom/courier traffic.
- **Delivery Courier on Tight Clock**: Needs clear exterior signage, instant grab-and-go rack (`no host wait`), and short-term curb/bike parking within `30 m`.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always separate incoming dirty bus-tub drop-off from the clean food pickup pass, even in compact kitchens, using a pass-through window or two-door one-way loop.
- **Restaurant Service Door Single-Hinged Collision Hazard**: Installing a single bi-directional swinging door between commercial kitchen prep areas and dining rooms causes server collision hazards. Install separate dedicated in and out one-way service doors with vision panels.
- **Single Kitchen Printer Bottleneck During Dinner Rush**: Routing dine-in and delivery orders to a single thermal kitchen printer without a digital KDS backup or paper-out alert causes silent ticket loss during peak service. Use redundant kitchen display screens or audible paper-low alarms.
- Starting weekend dinner service with minimum par-level backup ingredients forces mid-rush dish 86-ing and frantic staff runs; stage prepped backup pans in reach-in coolers above peak-hour forecasted covers.
- Organize walk-in and prep coolers strictly top-to-bottom by minimum safe cooking temperature, placing sealed raw poultry on the lowest shelf beneath ready-to-eat items. Gravity drips contaminate uncovered lower trays silently.
- Communicating severe food allergies only verbally to busy kitchen stations risks cross-contact errors amid loud dinner rush noise. Enter highlighted allergen tags directly into POS kitchen tickets.
- Separate third-party delivery pickup shelves and courier queuing outside the primary dining entrance whenever footprint allows. Mixing waiting drivers with seated guests crowds narrow host stands and degrades dine-in pacing.
- Finishing busy dining rooms strictly with tile, glass, and bare ceilings traps reverberation so normal conversation escalates into fatiguing noise. Add subtle under-table or ceiling acoustic baffles early in buildout.
- Listing allergens only for primary recipe ingredients without tracking shared fryers, prep boards, or sauces exposes diners to severe cross-contact risks; maintain a station-level allergen matrix accessible to front-of-house staff.
- Print clear standardized allergen tags directly beside menu items and maintain a current ingredient binder at the host station. Relying solely on memory during busy dinner rushes invites dangerous cross-contact mistakes.
- Packing peak-service menus with items competing for the same single fryer or oven station creates severe ticket bottlenecks even when other kitchen stations sit idle. Balance popular menu dishes evenly across cooking stations and verify ticket times under simulated rush loads.
- Quoting optimistic ten-minute wait estimates during peak dinner rushes frustrates waiting parties and triggers angry walkouts when actual seating stretches past half an hour. Quote conservative padded estimates paired with SMS waitlist updates so guests remain informed during peak turnover.
- Grouping drink stations, POS terminals, and hot-food pickup in one narrow corridor causes server collisions and cold dishes during dinner rush. Separate beverage, payment, and plating flow paths.
- Firing appetizers, grill entrees, and salads immediately upon ticket print leaves hot plates sitting cold under heat lamps waiting on slow-cooked items for the same table. Sequence station fire times by longest cook duration so every dish hits the pass simultaneously fresh.

- When peak delivery receiving props a walk-in cooler door open beyond a few minutes, ambient kitchen heat pushes perishable stock into the bacterial danger zone silently. Install self-closers, strip curtains, and audible door-ajar alarms set below the food-safety threshold.
- Placing extra tables and movable chairs to maximize seating density without enforcing minimum accessible aisle widths creates wheelchair bottlenecks and obstructs safe egress during peak service. Lock a continuous 36 inch minimum clear route between booths, tables, and service stations on every floor plan.
- Modifying or voiding a submitted table order at the point-of-sale terminal after the line printer has already fired creates a partial state split where cooks finish and plate cancelled items. Require a verbal or digital stop-order confirmation step from the expo station before issuing refunds or re-firing replacements.
- Placing high-output outdoor patio heaters beneath retractable vinyl awnings or low dining overhangs traps exhaust gases and creates ignition risk for seated guests. Enforce rated overhead and side clearances and ban unvented fuel heaters inside enclosed patio tents.
- Applying a generic quarterly grease-trap cleaning schedule fails in high-volume kitchens or jurisdictions mandating lower fat-oil-and-grease thickness limits. Verify municipal interceptor sizing and pump-out thresholds during site buildout and log service receipts.
- Holding cooked food under decorative lamps without calibrated internal temperature checks allows dishes to slip below safe holding thresholds silently during long service windows. Log internal probe temperatures on a scheduled timer and discard food exceeding time-temperature limits.
- Leaving handheld payment terminals on default tip-percentage prompts when a service charge is already applied causes accidental double tipping and chargeback disputes. Configure table-check templates to suppress extra tip defaults whenever automatic service charges are active.
- Incentivizing staff strictly on seat turnover speed pushes servers to drop checks and clear plates early, degrading guest satisfaction and encouraging skipped sanitation wipes between turns. Balance turn-time metrics with table-reset checklists and guest feedback gates so speed never overrides cleanliness or pacing.
- During peak dinner rushes, indoor waiting crowds quickly fill narrow vestibules and obstruct the main exit path required for emergencies. Define a marked outdoor or side-area waiting zone and switch to pager alerts once lobby occupancy reaches its cap.
- When hospitality staff add temporary tables or pull chairs into walkways during peak dinner service, wheelchair access and emergency exit widths drop below mandatory code minimums. Mark fixed floor clearance zones along main aisles and exits and prohibit overflow seating inside those boundaries.
- Rotating floor staff at peak dinner hour without a table-by-table handoff drops allergen notes and open modifiers. Hold a mandatory two-minute verbal pass-off on active checks before outgoing staff clock out.
- Allowing menu substitutions during busy dinner service to print without mandatory allergen warning tags exposes guests to hidden cross-contact ingredients. Require explicit allergen confirmation prompts on every modified order before the kitchen ticket fires.
- Staging packed takeout orders indefinitely at room temperature during courier delays lets food cross into unsafe bacterial growth windows. Track exact pack timestamps on every ticket and enforce automatic discard-and-remake thresholds.
