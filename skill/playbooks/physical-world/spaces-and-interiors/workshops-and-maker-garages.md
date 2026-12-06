---
id: physical-world/spaces-and-interiors/workshops-and-maker-garages
pillar: physical-world
subdomain: spaces-and-interiors
tags: [workshop, woodworking, electrical-load, dust-collection, safety]
---

# Domain Playbook: Workshops & Maker Garages

*Covers: Stationary tool infeed/outfeed clearances, 20A/240V power distribution, dust collection CFM and ducting, fume extraction, fire/flammable storage, and material staging.*

## Map
- **Sheet-Goods & Stock Flow**: Vehicle/door unloading -> rack storage -> breakdown zone (track saw / miter) -> table saw / planer -> assembly bench -> finishing bay.
- **Machine Safety Envelopes**: Kickback zones behind table saw blade, outfeed clearance, jointer/planer long-board sweep, and grinder/welder spark radius (`>= 10 m` clear of combustibles).
- **Power & Compressed Air Grid**: Subpanel capacity (`60–100A`), dedicated 120V/20A tool vs lighting circuits, 240V drops (`L6-20` / `NEMA 6-50`), ceiling reels, and air-line moisture traps.
- **Dust & Fume Extraction**: Main trunk velocity (`>= 4000 FPM` / `20 m/s` for wood dust), blast gates, HEPA micron filtration, and dedicated soldering/laser/resin exhaust to outdoors.
- **Hazardous & PPE Station**: Flammable steel cabinet, oily-rag self-closing metal can, Type ABC fire extinguisher at exit door, eyewash/first-aid, and ear/eye/respirator rack at threshold.

## Simulate
1. **8-Foot Sheet & Long-Board Clearance Test**:
   - Table saw ripping a `244 cm` (`8 ft`) sheet requires `>= 260 cm` clear infeed AND `>= 260 cm` clear outfeed (`~5.5 m` total longitudinal axis including saw depth). For a `305 cm` (`10 ft`) board on a planer/jointer, verify `6.5 m` clear run or mobile-base rotation toward garage door.
2. **Simultaneous Motor + Dust Collector Load Math**:
   - Startup inrush current on an induction motor (`1.5–2 HP` table saw or planer = `15–18 A` running, `35+ A` locked-rotor startup) + dust collector (`12–15 A`) on a single 20A/120V circuit trips instantly. Verify dust collector and high-draw machines sit on separate 20A circuits (or 240V branches) AND keep shop lighting on an independent circuit so a tripped tool breaker never plunges spinning blades into darkness.
3. **Dust Collection CFM & Static Pressure Check**:
   - Table saw / planer ports (`100 mm` / `4 in`) need `350–400 CFM` at the port (`~4000 FPM` airspeed to keep chips suspended). Corrugated flex hose loses `~3×` static pressure per meter compared to smooth metal duct; limit flex runs to `< 1.5 m` at tool drops.
4. **Spontaneous Combustion & Spark Isolation Check**:
   - Walk finishing and grinding workflows: boiled linseed oil / polyurethane rags piled in plastic trash can self-heat and ignite within hours; verify water-filled or UL oily-rag metal can. Confirm wood sawdust piles are swept `>= 3 m` clear before any angle-grinder or MIG-welder arc.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Lights and outlets on same 20A circuit** | Planer stalls or saw hits knot | Breaker trips, plunging user into pitch-black room next to a coasting spinning blade |
| **Table saw aimed toward entry door/walkway** | Unmarked kickback zone behind blade | Co-occupant walking in enters direct projectile line of high-speed wood kickback |
| **Long corrugated flex hose runs (>3 m)** | Cheap flex ducting routed across ceiling | Static pressure spikes; chips settle inside hose, clogging collector and burning motor |
| **Resin/laser/solvent curing in sealed garage** | Zero negative-pressure outdoor exhaust | VOC/isocyanate fumes migrate through house-to-garage door into living quarters |
| **Oily finishing rags in regular shop bin** | Tung/linseed oil cleanup tossed dry | Exothermic oxidation ignites shop bin overnight |
| **Mobile bases without wheel-lock brake check** | Pushing heavy oak onto unlocked saw stand | Machine skates mid-cut, binding blade and causing violent kickback |
| **Extension cords daisy-chained under sawdust** | 16 AWG orange cords feeding 15A miter saw | Voltage drop overheats motor brushes and creates cord-arcing fire risk in wood shavings |

## Edge Cases
- **Vehicle-Shared Garage**: Must clear `5.5 × 2.8 m` car parking envelope in `< 10 min` reset; stationary tools require lockable heavy-duty casters and overhead cord reels.
- **Unconditioned Climate Condensation**: Dew-point swings rust cast-iron saw beds overnight and freeze water-based glues/paints (`< 5°C`); specify paste-wax barrier + insulated cabinet for finishes/batteries.
- **Lithium Tool Battery Charging Rack**: Charging dozens of high-capacity packs on wooden shelves above flammable solvents risks catastrophic thermal runaway; mount chargers on non-combustible cement board with smoke detector overhead.
- **Concrete Dust & Hearing Exposure**: Cutting masonry/MDF indoors without N95/P100 + shop vac HEPA exhaust contaminates entire garage with respirable silica/formaldehyde dust.

## Personas
- **Weekend Woodworker (1-Car Garage)**: Needs fold-down outfeed bench, mobile tool bases with 10-minute car-park reset, and `4 in` shop-vac/cyclone setup.
- **Metalworker / Welder**: Needs 240V/50A outlet, fire-watch 30-min post-weld timer, weld-curtain UV shielding, and zero open sawdust/solvent containers.
- **3D Printer / Laser / Electronics Maker**: Needs enclosure negative-pressure window exhaust, ESD mat, dedicated quiet ventilation, and fire-suppression ball/smoke alarm above printers.
- **Shared Family Utility Garage**: Requires hard physical boundary (`lockable cabinet + master power cutoff switch`) preventing kids from energizing saws or accessing blades/chemicals.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always put workshop overhead lighting on a completely separate breaker from power-tool outlets so a stalled cut never leaves a spinning blade in the dark.
