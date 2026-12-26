---
id: physical-world/spaces-and-interiors/home-layouts-and-circulation
pillar: physical-world
subdomain: spaces-and-interiors
tags: [floorplan, circulation, clearances, furniture-layout, sightlines]
file_types: ["*.dwg", "*.dxf", "*.svg", "*floorplan*"]
---

# Domain Playbook: Home Layouts & Circulation

*Covers: Residential room zoning, primary/secondary traffic arteries, door and drawer swing arcs, hands-full transit paths, pinch points, and furniture clearances.*

## Map
- **Primary Traffic Arteries**: Entry -> kitchen, bedroom -> bathroom, kitchen -> dining, and exterior exit corridors (`>= 90 cm / 36 in` clear width; `>= 105–120 cm` for two-way pass).
- **Activity & Clearance Envelopes**: Seating pull-back zones, sofa-to-coffee-table legroom, bed perimeter walkarounds, and closet/cabinet door arcs.
- **Entry & Drop Zone**: Threshold mat, coat/shoe landing spot, key/bag shelf, and parcel staging area inside the first `1.5 m` of entry.
- **Door, Window & Vent Hardware**: Hinge side, swing radius (`80–90 cm`), sliding pocket travel, casement window protrusion, and baseboard/floor HVAC register locations.
- **Sightlines & Acoustic Buffers**: Front-door line of sight into private zones, TV glare/viewing angle, and shared wall adjacency (bedroom vs laundry/living).

## Simulate
1. **Arrive -> Act -> Exit Pinch-Point Walkthrough**:
   - Trace 4 daily loops on the plan: (a) groceries from car/door to fridge, (b) hot pot/tray from kitchen to dining table, (c) laundry basket from bedroom to washer, (d) midnight bathroom walk in the dark.
   - Verify every corner turn with groceries or laundry has `>= 90 cm` clear path and zero diagonal shin-height obstacles (coffee table corners, ottomans).
2. **Furniture Clearance Math**:
   - Dining table pull-back: `table_edge_to_wall >= 90 cm` (`36 in`) for chair exit; `>= 110 cm` (`44 in`) if someone must walk behind a seated diner.
   - Living room spacing: coffee table to sofa `40–45 cm` (`16–18 in` knee clearance without blocking shin walk-through). TV viewing distance `~1.2–1.6 × screen_diagonal` for 4K (`~2.0–2.5 m` for a 65-inch screen).
   - Bed perimeter: `>= 60 cm` (`24 in`) on each side for bed-making (`>= 75 cm` preferred); `>= 75 cm` at foot if a dresser sits opposite (plus `45 cm` drawer pull = `120 cm` total).
3. **Door & Drawer Collision Audit**:
   - Draw full 90° arcs for all hinged doors, fridge doors, oven doors, and dishwasher drop-down doors. Flag any arc intersecting another door leaf, stool, or narrow corridor (`< 60 cm` remaining bypass).
4. **Peak Occupancy vs Empty Room Test**:
   - Simulate hosting 6–8 guests or moving a queen mattress (`152 × 203 cm`) / sofa through hallways and 90° turns (`hall_width + doorway_width >= item_diagonal` for rigid frames).

## Line-Level & Implementation Checks
- **Corridor & Furniture Clearances**: Verify primary arteries (`>= 90 cm` single, `>= 105–120 cm` two-way), dining chair pull-back (`>= 90–110 cm`), coffee-table gap (`40–45 cm`), and bed-side walkaround (`>= 60 cm`).
- **Door/Drawer Swing-Arc Collisions**: Check every 90° door arc, fridge hinge (`110–130°`), and dresser drawer pull (`+45 cm`) for overlaps or `<60 cm` pinched bypasses.
- **HVAC Register & Delivery Turn Geometry**: Confirm zero sofas/bookcases cover floor/wall HVAC registers and verify `hall_width + doorway_width >= sofa_diagonal` on 90° turns.
- **Stair-Landing & Entry Drop Zone**: Verify `>= 90 cm` landing depth before cross-doorways and dedicated shoe/coat/parcel drop inside first `1.5 m`.

## Verification Commands
```bash
# Check floorplan/layout files for unresolved placeholders or missing clearance dimensions
rg -n "(TBD|TODO|PLACEHOLDER)" *floorplan* *layout* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Circulation routed through TV zone** | Hallway ends across sofa-to-TV sightline | Constant visual interruption and toe-stubbing along the coffee-table pinch point |
| **Drawer/door arc collision** | Nightstand or dresser blocks closet/entry door | Door stops at 55°, trapping user inside or chipping furniture veneer weekly |
| **Bed pushed flush to corner (2 adults)** | Trying to save floor area in mid-sized room | Inner sleeper must crawl over partner at night; fitted-sheet changes require pulling bed out |
| **Oversized sectional in narrow room** | Buying for showroom scale, not plan scale | Leaves `< 60 cm` bypass corridor; blocks balcony slider or HVAC return vent |
| **Missing entry landing zone** | Shoes, coats, and packages hit bare hallway | Clutter migrates onto dining table and blocks front-door inward swing |
| **Blocked floor/wall HVAC registers** | Sofa skirt or bookcase placed over supply grille | Room overheats/freezes while furnace/AC short-cycles due to static pressure spike |
| **Sharp corner at high-speed turn** | Square marble table near dark hallway junction | Frequent hip/shin bruising during hands-full or nighttime walks |

## Edge Cases
- **Out-Swinging Exterior Doors & Storm Doors**: Can trap users on narrow landings (`< 90 cm` deep) or collide with porch railings when carrying boxes.
- **Double-Door Refrigerator Clearance**: Thick French doors require `35–50 cm` lateral hinge swing clearance past adjacent walls/casings to open drawers fully (`110–130°`).
- **Open-Concept Acoustic Bleed**: Kitchen range hood (`55–70 dBA`) or dishwasher directly adjacent to open living sofa drowns out conversation and TV dialogue.
- **Pocket Doors on Plumbing/Electrical Walls**: Plumbing stacks or load-bearing studs block pocket cavities unless caught before framing.
- **Staircase Top/Bottom Landing Depth**: Less than `90 cm` before a cross-doorway creates a severe fall hazard when stepping backward to open a door.

## Personas
- **Parent Carrying Infant & Groceries**: Needs single-hand lever handles, `>= 95 cm` clear entry-to-kitchen corridor, and soft-radius corners at waist/hip height.
- **Mobility-Aid / Crutches User**: Requires `>= 91.5 cm` (`36 in`) straight clearance, `>= 150 cm` turning circles in key junctions, and zero loose throw rugs.
- **Frequent Host**: Needs expandable dining circulation (`110 cm` behind chairs), clear coat/shoe staging for 8+ pairs, and uninterrupted conversation triangles (`<= 2.7 m` seat-to-seat).
- **Renter with Modular Furniture**: Cannot move walls or vents; needs layout options tested against existing outlets, radiator zones, and lease non-damage mounting.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Arranging oversized living room seating solely against wall perimeters without taping actual door-swing arcs and circulation lanes creates tight pinch points that force awkward sideways walking. Leave clear walking width along primary entry-to-seating paths.
- Sizing hallway intersections or bathroom pivot zones below a 60-inch turning diameter prevents full wheelchair rotation and forces backward exits. Reserve clear floor turning circles free of cabinetry, radiators, and door swings at key residential junctions.
- When an area rug sits completely inside a seating ring without touching furniture legs, the room feels disconnected and stools rock awkwardly; size rugs so at least the front legs of sofas and chairs rest solidly on the surface.
- Pushing upholstered sofas or floor-length drapes flush against baseboard heaters or air returns traps heat and starves room circulation; preserve a minimum clearance gap around supply vents and return grilles.
- Designate a compact vertical hook rail, small tray, and closed shoe bench immediately inside primary home entrances. Missing drop zones scatter daily clutter across kitchen counters and living-room sofas immediately upon arrival.
- When planning bedroom layouts using bare mattress dimensions alone, thick headboards and footboards squeeze side clearances against hinged closets; measure full outer frame size plus door swing arcs before ordering.
