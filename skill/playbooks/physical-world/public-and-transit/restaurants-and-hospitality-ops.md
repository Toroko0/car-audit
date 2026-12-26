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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Placing high-output outdoor patio heaters beneath retractable vinyl awnings or low dining overhangs traps exhaust gases and creates ignition risk for seated guests. Enforce rated overhead and side clearances and ban unvented fuel heaters inside enclosed patio tents.
- Starting weekend dinner service with minimum par-level backup ingredients forces mid-rush dish 86-ing and frantic staff runs; stage prepped backup pans in reach-in coolers above peak-hour forecasted covers.
- Staging packed takeout orders indefinitely at room temperature during courier delays lets food cross into unsafe bacterial growth windows. Track exact pack timestamps on every ticket and enforce automatic discard-and-remake thresholds.
- Applying a generic quarterly grease-trap cleaning schedule fails in high-volume kitchens or jurisdictions mandating lower fat-oil-and-grease thickness limits. Verify municipal interceptor sizing and pump-out thresholds during site buildout and log service receipts.
- Leaving handheld payment terminals on default tip-percentage prompts when a service charge is already applied causes accidental double tipping and chargeback disputes. Configure table-check templates to suppress extra tip defaults whenever automatic service charges are active.
