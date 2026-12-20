---
id: physical-world/spaces-and-interiors/gardens-and-outdoor-zones
pillar: physical-world
subdomain: spaces-and-interiors
tags: [gardens, outdoor-living, drainage, irrigation, hardscape]
file_types: ["*.dwg", "*.dxf", "*.svg", "*garden*", "*irrigation*"]
---

# Domain Playbook: Gardens & Outdoor Zones

*Covers: Sun/shade solar arcs, lot grading and drainage slopes, drip/sprinkler irrigation hydro-zoning, hose/utility reach, patio clearance, wind/weatherproofing, and maintenance load.*

## Map
- **Solar & Microclimate Zones**: True south/west sun hours (full sun `>= 6 hr`, part shade `3–6 hr`, deep shade `< 3 hr`), reflected wall heat, and frost pockets.
- **Grading & Drainage Topology**: Positive slope away from house foundation, permeable vs impermeable hardscape ratio, French drains/swales, and downspout discharge points.
- **Patio & Outdoor Living Clearances**: Dining/grill zone spacing, grill clearance from siding/eaves, outdoor kitchen utilities, and pathway widths (`>= 90–120 cm`).
- **Irrigation & Hose Reach**: Spigot locations, static water pressure (`PSI/bar`), backflow preventer, hydro-zoned drip lines vs turf rotors, and hose-drag radius (`15–30 m`).
- **Wind, Shade & Lighting Envelope**: Pergola/umbrella wind uplift anchoring, dark-sky low-glare path lighting (`2700K`), and mosquito/pest breeding water check.

## Simulate
1. **Foundation Slope & Storm Runoff Math**:
   - Check grading within `3 m` of house foundation: target `2–5%` slope away (`2–5 cm` drop per meter, i.e., `>= 15 cm` drop over `3 m`). A patio poured flat (`0%`) or sloping toward siding pools rainwater directly against sill plates and basements.
   - Runoff check: `100 m²` roof/patio in a `50 mm/hr` storm dumps `5,000 L/hr` (`~83 L/min`). Verify downspout extensions (`>= 1.8 m` from foundation) or dry-well/rain-garden surge capacity.
2. **Seasonal Solar Arc & Shade Walkthrough**:
   - Trace summer solstice (`~70°` midday sun) vs equinox (`~45°`) vs winter (`~23°`). A pergola oriented only for noon shade leaves a west-facing patio unusable from 15:00–19:00 unless vertical drop screens or western specimen trees block low-angle sun.
3. **Irrigation Flow & Hydro-Zone Budget**:
   - Sum emitter flow (`L/hr` or `GPM`) per zone against spigot flow rate (`typically 15–22 L/min` / `4–6 GPM` at `35–50 PSI`). Never mix high-flow lawn spray heads (`10+ mm/hr`) on the same valve as low-flow drip emitters (`2 L/hr`), or beds drown while turf dries.
4. **Grill, Fire Pit & Patio Clearance Check**:
   - Maintain `>= 1.5–3.0 m` between open-flame grills/fire pits and vinyl siding, wooden fences, and low tree canopies. Verify dining chair pull-back on deck/paver edge (`>= 90 cm` from table to railing/drop-off) so rear chair legs never slip off step edges.

## Line-Level & Implementation Checks
- **Foundation Slope & Weep Clearance**: Verify `2–5%` grade away from house (`>= 15 cm` drop over `3 m`), `>= 15 cm` soil/mulch clearance below siding/weep screeds, and downspout extensions `>= 1.8 m`.
- **Hydro-Zone & Flow-Rate Sum**: Sum emitter `L/hr` (`GPM`) per irrigation valve (`<= 80%` of spigot flow) and confirm drip emitters never share a valve with turf spray heads.
- **Fire, Deck-Edge & Utility Clearances**: Verify `>= 1.5–3.0 m` grill/fire-pit clearance from siding/eaves, `>= 90 cm` dining chair pull-back from deck drop-offs, and `811` utility locate before digging.
- **Impervious Cover & Backflow Check**: Confirm hardscape `%` sits under municipal cap and exterior backflow preventer has winter drain isolation.

## Verification Commands
```bash
# Check garden/irrigation layout files for unresolved placeholders or missing slope/flow specs
rg -n "(TBD|TODO|PLACEHOLDER|0% slope)" *garden* *irrigation* *layout* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Patio or mulch piled above weep holes/siding** | Raising garden bed against house wall | Termites bridge soil into framing; rainwater wicks into sheathing and rots rim joists |
| **Flat patio or trapped planter against wall** | Zero drainage slope or missing French drain | Standing puddles freeze-crack pavers in winter and breed mosquitoes in summer |
| **Mixed drip & spray on one irrigation zone** | Tapping drip line off turf sprinkler head | Either shrubs rot from over-watering or lawn burns out from under-duration |
| **Planting mature-width trees 1 m from slab** | Buying small 1-gallon sapling at nursery | Roots heave pavers/sewer lines in 7–10 years; branches scrape roof shingles |
| **Hose spigot stranded across stairs/beds** | Single bib far from vegetable beds | Dragging 30 m kinked hose crushes border plants; beds get neglected during August heatwaves |
| **Unweighted patio umbrella / light pergola** | Gusty afternoon thunderstorm (`>50 km/h`) | Canopy launches like a sail, shattering glass patio tables or ripping deck railings |
| **High-maintenance turf/annuals on steep slope** | Grass planted on `>25%` grade | Impossible to mow safely; fertilizer and topsoil wash straight into storm drains |

## Edge Cases
- **Clay vs Sandy Soil Percolation**: Heavy clay drains `< 5 mm/hr`; raised beds (`>= 30 cm` deep) or soil amendments prevent root asphyxiation better than digging deep bathtub holes in clay.
- **Underground Utilities & Septic Drainfields**: Digging post holes or planting deep-rooted trees over septic leach fields or unmarked gas/fiber lines risks catastrophic breakage; require utility locate (`811` / local equivalent) before augering.
- **Freeze-Thaw Backflow & Spigot Burst**: Uninsulated exterior hose bibs or PVB backflow valves left pressurized below `0°C` crack brass bodies inside exterior walls.
- **HOA / Municipal Dark-Sky & Impervious Cover Caps**: Exceeding impervious lot coverage (`typically 35–45%`) triggers permit rejection; use permeable pavers/gravel where near cap.

## Personas
- **Low-Maintenance Urban Patio Owner**: Wants drought-tolerant natives, automated Wi-Fi drip timer with rain sensor, and `< 20 min/week` sweep/watering upkeep.
- **Home Vegetable Gardener**: Needs `6–8 hr` unobstructed south sun, close hose spigot + compost bin within `10 m`, deer/rabbit fencing (`>= 1.2–2.4 m` depending on pest), and wheel-barrow-wide (`>= 90 cm`) mulch paths.
- **Outdoor Entertainer / Family**: Needs `>= 3.5 × 4.0 m` dining clear footprint, safe sightline from kitchen window to play lawn, and wind-anchored shade.
- **Sloped / Flood-Prone Lot Owner**: Needs terraced retaining walls with perforated drainpipe + gravel backfill (`>= 30 cm` clean stone), swales, and zero wood-to-soil contact.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Keep soil, mulch, and paver grades at least 15 cm below exterior siding/stucco weep screeds to prevent moisture wicking and concealed termite entry.
- **Outdoor Garden Irrigation Timed During Peak Midday Evaporation**: Running overhead sprinklers during hot midday sun wastes significant water to wind drift and evaporation while leaving foliage damp and susceptible to scorching or fungal stress. Water at root level with drip lines in early morning hours before peak heat and group plants by shared moisture needs.
- **Outdoor Garden Drip Irrigation Pressure Regulator Omission**: Connecting low-flow garden drip irrigation tubing directly to municipal hose bibbs without pressure regulators bursts emitters. Install a 25 PSI pressure regulator and backflow preventer on garden drip supply lines.
- **Aggressive-Root Plantings Near Sewer Lines and Patios**: Planting running bamboo or aggressive-root trees near home foundations, patios, or sewer laterals without a deep root barrier leads to heaved pavers and pipe intrusion. Install a 30-inch HDPE root barrier or select clumping non-invasive species.
- Positioning outdoor dining tables purely for morning aesthetics without checking late-afternoon low-angle western sun leaves patios unbearably hot during prime dinner hours. Track seasonal sun angles across the lot before placing permanent decks, pergolas, or movable shade umbrellas.

