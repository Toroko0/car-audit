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
- Frame exterior wood and composite decks with a gentle 1 to 2 percent drainage slope away from the building foundation and maintain uniform board spacing gaps. Flat unsloped surfaces pool rainwater against siding and accelerate rot and slip hazards.
- When thirsty vegetable or herb beds sit far from outdoor hose bibs with no drip line, mid-summer hand-watering gets skipped easily; place high-maintenance beds near water access or install a simple timed drip line.
- Planting nursery perennials and shrubs based on pot size instead of mature canopy spread creates crowded damp foliage prone to fungal blight and overgrown walkways; space plantings strictly by mature width plus airflow margin.
- Placing vegetable beds at the far rear corner of a yard without hose or drip reach adds daily friction that causes inconsistent watering during heatwaves. Align bed zones with existing water lines or drip timers.
- Planting shrubs and vegetables based on seedling size instead of mature canopy spread causes overcrowding, poor airflow, and fungal disease. Space plants to full mature width and map afternoon shade drift.
- Resting active moist compost bins directly against timber property fences traps continuous dampness that rots boards quickly. Leave a clear airflow gap between compost stations and wooden structures.
- Planting sun-demanding turfgrass under dense tree canopies or north-facing eaves causes thinning, moss encroachment, and muddy compaction. Replace deep-shade lawn zones with shade-tolerant groundcovers, permeable mulch beds, or stepping stones instead of repeatedly reseeding grass.
- Run lawn and garden irrigation early in the morning before sunrise rather than midday heat or late evening. Midday watering loses moisture rapidly to wind evaporation while damp overnight foliage promotes fungal disease.
- Mounding wood mulch straight up against tree trunks traps constant dampness against bark, promoting rot and pest tunneling around root collars; spread flat doughnut rings keeping mulch pulled back from trunk flare.
- When piling thick mulch cones straight up against tree trunks, trapped moisture encourages decay and girdling roots; pull mulch back a few inches in a flat donut ring exposing the natural root flare.
- When outdoor stone patios sit dead-level or pitch subtly toward exterior walls, heavy rain pools against siding and seeps into foundations; establish a gentle consistent slope away from the structure during base prep.
- Planting outdoor herbs or flowers straight into decorative sealed cachepots traps standing water around roots and invites rapid fungal rot. Always use inner nursery pots with drainage holes or drill outlets first.
- Spacing newly bought saplings and shrubs according to nursery pot diameter rather than mature canopy width crowds beds within three seasons, blocking sunlight and trapping damp foliage that invites fungal blight. Space plantings by mature label dimensions from day one.
- When buying plants solely by appearance without observing how many direct sun hours a patio receives, full-sun varieties stretch weakly and fail to bloom; track hourly sun patches for one clear day before planting.
- Installing running bamboo species directly into open soil lets underground rhizomes shoot meters beneath fences and crack nearby concrete paths within seasons. Select clumping non-invasive varieties or install deep high-density polyethylene root barriers checked annually along soil edges.
- Check mature height, root spread, and full canopy diameter before planting saplings near foundations, sidewalks, or sunny vegetable beds. Compact nursery pots conceal future structural root heave and deep shade.
- When planting saplings close to walls, eaves, or walkways based on pot size alone, mature trunks and roots later heave paving and scrape siding; measure spacing from the species expected mature canopy radius.

- When garden bed mulch or regrading brings damp soil close to exterior receptacle boxes or low-voltage junction seals, standing splash water breaches weatherproof covers and trips protection circuits; keep finished grade well below electrical enclosures and maintain clear drainage away from patio wiring.
- When buried irrigation lines and backflow assemblies remain pressurized through the first sub-freezing night, trapped water expands and fractures brass valves and lateral pipes. Blow out or gravity-drain every zone before the seasonal freeze date and isolate the main shutoff.
- Installing reclaimed or rainwater spigots without clear labeling or backflow prevention creates silent cross-contamination risks near vegetable beds and play areas. Fit certified backflow preventers and mount durable high-contrast non-potable signage at every outlet.
- Installing exterior supply pipes shallower than the regional frost depth causes trapped winter water to freeze, expand, and split joints underground. Bury pressurized lines below the local frost line or install low-point drain valves for seasonal blowouts.
