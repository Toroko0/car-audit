---
id: physical-world/spaces-and-interiors/workshops-and-maker-garages
pillar: physical-world
subdomain: spaces-and-interiors
tags: [workshop, woodworking, electrical-load, dust-collection, safety]
file_types: ["*.dwg", "*.dxf", "*.svg", "*.csv", "*workshop*", "*garage*"]
risk_domain: life-safety
---

# Domain Playbook: Workshops & Maker Garages

*Covers: Stationary tool infeed/outfeed clearances, 20A/240V power distribution, dust collection CFM and ducting, fume extraction, fire/flammable storage, and material staging.*

## Map
- **Scope Boundary**: Shop-layout and workflow audit only—never replaces a licensed electrician or fire marshal for 240V subpanels, dust-collection grounding, or hazardous-material ventilation.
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

## Line-Level & Implementation Checks
- **Infeed/Outfeed & Kickback Clearances**: Verify `>= 260 cm` clear infeed and `>= 260 cm` outfeed on table saws (`8 ft` sheet), `>= 6.5 m` total run on planers/jointers, and zero entry doors in the table-saw kickback line.
- **Breaker Separation & Cord Sizing**: Confirm overhead lighting sits on a separate breaker from tool outlets, dust collector has its own `20A`/`240V` circuit, and `12 AWG` (never `16 AWG`) cords feed `15A` saws.
- **Dust CFM & Flex-Hose Limit**: Verify `350–400 CFM` at `100 mm` ports (`>= 4,000 FPM`) and `<1.5 m` corrugated flex drops, plus outdoor negative-pressure exhaust for resin/laser/soldering.
- **Fire, Oily-Rag & PPE Checklist**: Confirm UL self-closing oily-rag metal can, flammable cabinet, Type ABC extinguisher at exit door, non-combustible Li-ion charging backing, and PPE rack at threshold.

## Verification Commands
```bash
# Check workshop layout/circuit CSVs for missing breaker assignments or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|16 AWG)" *workshop* *garage* *layout* *.svg 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*workshop*.csv')+glob.glob('*garage*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always put workshop overhead lighting on a completely separate breaker from power-tool outlets so a stalled cut never leaves a spinning blade in the dark.
- **Workshop Dust Collector Running Open Branch Lines**: When a woodworking shop runs a single dust collector to multiple stationary tools without blast gates at each branch, static pressure drops across unused ports and fine dust escapes at the active tool; install and close blast gates on idle branches.
- **Single-Stage Dust Collector Fine-Filter Clogging**: Place a cyclone separator upstream of a fine-particle filter when pairing dust collection with both planers and sanders; sending mixed shavings and fine dust straight into a single-stage filter cakes the media quickly and drops airflow below capture velocity.
- **Workshop Dust Collector Table Saw Concurrent Power Draw**: Running heavy stationary workshop tools and dust collectors on a shared 15-amp branch circuit trips breakers continuously. Install dedicated 20-amp dual circuits for high-draw power tools and dust extractors.
- **Enclosed Maker Workshops Lacking Dust Extraction**: Running saws, sanders, or resin printers in an enclosed garage workshop without point-of-source dust collection or exhaust venting accumulates hazardous fine particulates and VOCs. Couple power tools to HEPA extraction and vent resin fumes outdoors.
- Setting fire extinguishers behind stored lumber or heavy toolboxes leaves them unreachable during sudden shop sparks. Mount ABC-rated extinguishers visibly near the primary exit doorway with clear floor access.
- Keeping acetone, stains, and aerosol cans on open shelves next to space heaters or grinder spark paths risks rapid flash fires. Isolate flammable liquids inside closed metal cabinets away from ignition zones.
- Operating saws or sanders inside an enclosed home workshop without source dust capture and makeup air coats adjacent rooms in fine airborne dust. Pair local tool extraction with cross-ventilation before cutting.
- Running rotary woodworking tools in enclosed garages without source dust extraction fills air with respirable fine particles that linger for hours; pair cutting tools with a dedicated cyclonic dust collector and wear rated respiratory protection.
- Lighting a workbench with only a center ceiling bulb behind the operator casts torso shadows straight across precision saw and solder lines. Mount bright linear task lights directly over the front bench edge.
- Running a table saw and shop vacuum simultaneously off one shared fifteen-amp garage circuit repeatedly trips breakers mid-cut, ruining workpieces and distracting operators; map outlet circuits and separate dust extraction from saw loads.
- Leave full outfeed clearance matching your longest sheet stock and install a level outfeed table or roller stand behind table saws. Unsupported exiting boards tip downward off the saw bed and cause dangerous kickback.
- When routing long plastic duct runs for fine wood-dust extraction, bond conductive metal segments and run a continuous grounded wire to earth at the collector chassis. Dry particulate friction builds static charges that can cause painful shocks and spark ignition hazards near fine dust clouds.
- Store paints, finishes, and volatile solvents inside a dedicated metal safety cabinet positioned away from grinders, welders, and heater ignition sources. Open wooden shelves near power tools invite severe flash fires from vapors.
- Leaving gasoline cans, solvent rags, and aerosol paints on the floor beside open-flame gas water heaters or furnaces lets drifting low-lying vapors ignite violently. Store combustible liquids strictly inside sealed UL-listed flammable cabinets elevated away from ignition sources and oil-soaked rags in lidded metal cans.
- Connecting high-volume woodworking saws and planers to narrow shop-vac hoses with sharp elbows drastically drops cubic-feet-per-minute suction and leaves fine airborne dust in the shop. Use smooth-walled larger ducts matched to tool ports, minimize tight bends, and seal blast-gate joints against leaks.
- Mount workshop wall outlets slightly above workbench height (roughly 44 to 48 inches) rather than standard low residential heights. Elevated receptacles stay reachable above stacked tools and lumber sheets.
- Positioning table saws or miter benches without clear front-and-rear stock-handling clearance forces long boards into doorways or pinch points that elevate kickback hazards. Verify full material sweep lengths and dedicated dust extraction access before anchoring machinery.
- Stretching temporary power cords across primary shop walkways creates serious snag and trip hazards near active saws and benches. Route overhead drops or low-profile floor cord covers outside walking lanes.

- Store no more than 60 gallons of Category 1, 2, or 3 flammable liquids (120 gallons Category 4) in a single fire-rated cabinet featuring a 2-inch spill sill, three-point latch, and conspicuous "Flammable - Keep Fire Away" labeling per 29 CFR 1910.106(d)(3).
- Parking metal grinders or welding benches within a few feet of flammable solvent cabinets allows stray sparks to ignite escaping vapors during door openings; maintain dedicated ignition-free clearance zones and keep flammable containers sealed inside listed metal cabinets.
- Tossing linseed oil or solvent-soaked finishing rags into a standard plastic trash bin traps exothermic oxidation heat inside crumpled fabric and can ignite unattended overnight. Lay oily rags flat on non-combustible metal to dry completely or store them inside a lidded metal oily-waste can.
- Connecting a 150 PSI shop compressor line directly to a tool or coiled hose rated below peak cut-out pressure causes sudden burst failure and shrapnel risk at the regulator boundary. Install a lockable inline pressure regulator set below the lowest-rated attached tool and inspect hoses before each pressurized session.
- Using plain toggle switches on bench tools causes unexpected automatic restarts when a tripped breaker is reset, risking kickback or hand injury. Fit magnetic no-volt release switches that drop out on power loss and require deliberate manual reset.
- When workshop dust collectors run on standard filter bags without pressure gauges or scheduled shaking, fine sawdust cakes inside pleats and halves suction long before motors sound strained. Mount a simple differential pressure check and empty collection bins well before full capacity.
- Starting a cast-iron table saw or planer near full breaker capacity triggers momentary inrush current three to five times above its running amperage and trips thermal-magnetic breakers. Size workshop branch circuits for motor startup surge and avoid running heaters on the same line.
