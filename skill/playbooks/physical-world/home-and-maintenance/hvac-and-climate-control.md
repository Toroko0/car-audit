---
id: physical-world/home-and-maintenance/hvac-and-climate-control
pillar: physical-world
subdomain: home-and-maintenance
tags: ["hvac", "ductwork", "airflow", "ventilation", "climate-control"]
file_types: ["*.md", "*.pdf", "*.csv", "*hvac*", "*duct*", "*mechanical*", "*climate*"]
---
# Domain Playbook: HVAC & Climate Control

*Covers: Residential and light-commercial HVAC load sizing (Manual J/S/D), ductwork layout and supply/return separation, static pressure and airflow balancing, thermostat placement, condensate drainage and float-switch protection, heat-pump defrost and auxiliary staging, and fresh-air ventilation (ERV/HRV) filtration.*

## Map
- Inventory every heating/cooling zone, air handler, heat pump or furnace, thermostat location, return-air path, and supply register with rated CFM and total external static pressure (TESP).
- Trace ductwork runs through conditioned vs. unconditioned spaces (attics, crawlspaces, garages) noting insulation R-value, mastic sealing, flex-duct kink radii, and branch damper positions.
- Map condensate drain routing, P-trap geometry, secondary overflow pan/float-switch wiring, and outdoor condenser clearance from walls, foliage, and winter snow/drift lines.
- Document ventilation intake and exhaust hoods (ERV/HRV, bath, kitchen, dryer), checking minimum horizontal/vertical separation to prevent exhaust recirculation into fresh-air supply.

## Simulate
1. **Short-Cycling & Uneven Zone Balance**:
   - Place the system under peak summer cooling or winter heating load with interior doors closed. Check whether any supply register blows across the thermostat or main return grille, or whether closed-door rooms pressurize and starve central returns.
2. **Cold-Climate Heat-Pump Defrost & Aux Heat Spike**:
   - Simulate a 20°F (-7°C) humid freezing spell. Verify defrost cycles terminate cleanly without blowing cold drafts into occupied rooms and that auxiliary resistance strips stage only below the calculated balance point.
3. **Condensate Drain Clog During High Humidity**:
   - Assume the primary condensate line plugs with biofilm mid-August. Confirm the secondary pan float switch cuts power to the cooling call before water stains ceilings or floods finished subfloors.
4. **High-MERV Filter Restriction / Static Pressure Climb**:
   - Model upgrading from MERV 8 to MERV 13 without upsizing the return grille. Verify total external static pressure stays within blower rated limits so evaporator coils do not freeze and blower motors do not overheat.

## Line-Level & Implementation Checks
- **Sizing & Load Basis**: Reject square-footage "rule of thumb" tonnage estimates; require room-by-room Manual J/S/D calculations accounting for window orientation, airtightness, and latent humidity load.
- **Supply / Return Geometry**: Verify supply registers keep adequate linear separation from main return grilles (minimum 10 ft where feasible) with throws directed away from return paths and thermostats.
- **Condensate & Moisture Safety**: Check that horizontal drain runs slope continuously toward discharge, include a cleanout tee and wet float switch, and never discharge into unvented cavities.
- **Ventilation Separation & Make-Up Air**: Confirm outdoor fresh-air intakes stay clear of dryer vents, combustion flues, and garages, and high-CFM range hoods include make-up air provisions.

## Verification Commands
```bash
# Search HVAC/mechanical plans for rule-of-thumb sizing or missing protection checks
rg -ni "sq ft per ton|rule of thumb|TBD|TODO|no float switch|unsealed" *hvac* *duct* *mechanical* *.md
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Supply register short-cycling into return** | Supply vent aimed directly at return grille or thermostat | Thermostat satisfies early and shuts off while distant rooms stay uncomfortable |
| **Oversized equipment from rule-of-thumb sizing** | No Manual J/S/D calculation; tonnage picked from floor area | Rapid cycling leaves high indoor humidity, clammy air, and mold risk |
| **Undersized return with high-MERV filter** | Single small return grille paired with thick pleated filter | Excessive static pressure freezes coils, cuts airflow, and burns out ECM blowers |
| **Missing condensate overflow interlock** | No secondary pan or wet-switch wired to shut off compressor | Silent biofilm clog floods ceilings, walls, or hardwood subfloors |
| **Exhaust recirculating into fresh-air intake** | ERV/HRV intake mounted close to bath/dryer/flue exhaust | Odors, moisture, or combustion exhaust pulled directly back into living spaces |

## Edge Cases
- **Closed-Door Pressure Imbalance**: Bedrooms lacking dedicated returns or undercut/jump-duct transfer grilles pressurize when doors shut, forcing conditioned air out through envelope leaks and pulling unconditioned air in elsewhere.
- **Attic Flex-Duct Sag & Kinking**: Long unsupported flex-duct runs pinched around framing reduce effective cross-section dramatically and spike noise while starving far bedrooms.
- **Smart Thermostat Internal Self-Heating**: Placing a thermostat on a sunny exterior wall, above a supply register, or next to a warm appliance causes persistent temperature offset and erratic runtime staging.
- **Dual-Fuel / Crossover Control Conflicts**: Uncoordinated smart-thermostat schedules running auxiliary heat strips simultaneously with heat-pump lockouts double utility bills during shoulder-season cold snaps.

## Personas
- **Homeowner / Renovation Lead**: Needs quiet, balanced room-by-room comfort, documented load calculations, accessible filter racks, and clear emergency shutoffs.
- **HVAC Design & Commissioning Tech**: Needs measured static pressure (`in. w.c.`), room-by-room CFM balancing reports, verified condensate float switches, and documented charge/subcooling targets.
- **Property / Facilities Manager**: Needs standardized filter MERV/size labels, scheduled condensate flush logs, and setback limits that protect plumbing in vacant spaces.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When an HVAC supply register sits directly adjacent to or aimed at the main return air grille, conditioned air short-circuits straight back so the thermostat shuts off while the rest of the zone stays uncomfortable; keep at least 10 ft linear separation and direct supply throws away from the return path.
- When high-efficiency MERV 13+ filters are installed into a shallow 1-inch return grille sized for fiberglass pads, restricted airflow spikes static pressure, freezes evaporator coils, and trips high-limit switches; upgrade to a deeper 4–5 inch media cabinet or expand total return grille area first.
- When cooling condensate lines omit a P-trap on the negative-pressure side of the air handler, blower suction prevents water from draining until the pan overflows when the fan shuts off; install a properly dimensioned trap with a cleanout tee and wire a secondary float switch to break the cooling call.
- When high-CFM kitchen range hoods (> 400 CFM) operate inside tightly air-sealed homes without dedicated make-up air, negative indoor pressure pulls combustion gases backward from gas furnaces or fireplaces; install an interlocked motorized make-up air damper whenever exhaust exceeds local threshold limits.
- When uninsulated refrigerant suction lines or cold supply plenums pass through hot humid unconditioned attics with minor vapor-barrier tears, continuous surface condensation drips steadily onto ceiling drywall and breeds hidden mold; seal every seam with vapor-tight mastic and maintain continuous closed-cell insulation jackets.
- When a heat-pump outdoor condenser is mounted flush under snow-shedding rooflines or at ground level without risers in snowy climates, packed ice blocks defrost drainage and bends coil fins; elevate outdoor units on wall brackets or risers above average snow depth and clear overhead avalanche paths.
