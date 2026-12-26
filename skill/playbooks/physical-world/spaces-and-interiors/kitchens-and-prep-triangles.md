---
id: physical-world/spaces-and-interiors/kitchens-and-prep-triangles
pillar: physical-world
subdomain: spaces-and-interiors
tags: [kitchen-layout, work-triangle, ventilation, appliance-circuits, food-prep]
file_types: ["*.dwg", "*.dxf", "*.svg", "*kitchen*", "*floorplan*"]
risk_domain: structural
---

# Domain Playbook: Kitchens & Prep Triangles

*Covers: Sink-stove-fridge work triangle, landing zones, prep-to-plate-to-dish flow, range hood CFM/makeup air, GFCI/20A circuits, and multi-cook collision zones.*

## Map
- **Scope Boundary**: Ergonomic and work-zone audit only—never replaces a licensed plumber, electrician, or HVAC contractor for gas lines, GFCI/AFCI circuits, or makeup-air venting.
- **Core Work Triangle**: Refrigerator <-> Sink (primary prep) <-> Range/Cooktop, with unobstructed path segments (`120–270 cm` each; sum `4.0–7.9 m`).
- **Mandatory Landing Zones**: Counter space flanking refrigerator (`>= 38 cm`), sink (`>= 60 cm` one side, `>= 45 cm` other), and range (`>= 38 cm` one side, `>= 30 cm` other; ideally `90 cm` continuous prep between sink and stove).
- **Dish & Trash Loop**: Sink -> trash/compost pull-out -> dishwasher -> dish cabinet within `1–2` steps without blocking the open dishwasher door (`65 cm` drop).
- **Ventilation & Fire Safety**: Ducted range hood width (`>= cooktop + 15 cm` on pro ranges), static-pressure duct path, makeup air trigger, and class ABC/K extinguisher reach.
- **Electrical & Plumbing Risers**: Dedicated 20A GFCI small-appliance branch circuits, dedicated 240V/40–50A range/oven feeds, and under-sink disposal/DW shutoffs.

## Simulate
1. **Cook-to-Plating-to-Cleanup Walkthrough**:
   - Trace 3 recipes simultaneously: (a) unloading groceries into fridge/pantry, (b) washing, chopping, boiling, and draining a heavy `5 kg` pasta pot at the sink, (c) clearing dirty plates into dishwasher while someone reaches the fridge.
   - Check aisle width: `>= 105 cm` (`42 in`) for single-cook aisle; `>= 120 cm` (`48 in`) for two-cook kitchens or opposing island + oven door (`65 cm` open oven + `55 cm` cook standing space).
2. **Appliance Circuit & Wattage Math**:
   - Count concurrent morning/dinner countertop loads: espresso machine (`1450 W`) + toaster (`1200 W`) + kettle (`1500 W`) + microwave (`1200 W`). One 20A/120V GFCI circuit supports `2400 W` max (`1920 W` continuous); plugging any two into the same branch trips the breaker. Verify `>= 2` separate 20A countertop circuits on distinct wall zones.
3. **Range Hood CFM & Duct Resistance**:
   - Size hood at `100 CFM per 10,000 BTU` of gas burners (or `~300–400 CFM` for induction/electric); subtract `25–50 CFM` per 90° duct elbow. If hood exceeds `400 CFM`, check local code for conditioned makeup air so negative pressure does not backdraft water heaters/fireplaces.
4. **Hot-Zone & Hands-Full Door Check**:
   - Never place main traffic corridor through the sink-to-stove carry path (boiling water carry risk). Verify oven/dishwasher doors do not trap a cook in a dead-end galley (`>= 90 cm` bypass around open door).

## Line-Level & Implementation Checks
- **Work-Triangle & Landing Dimensions**: Verify triangle legs (`120–270 cm` each, sum `4.0–7.9 m`), fridge landing (`>= 38 cm`), sink (`>= 60/45 cm`), range (`>= 38/30 cm`), and `>= 5 cm` wall filler beside fridge hinge.
- **Aisle & Door-Swing Clearances**: Confirm `>= 105 cm` single-cook / `>= 120 cm` two-cook aisles and verify open dishwasher (`65 cm`) does not lock trash pull-out or corner drawers.
- **Circuit & Makeup-Air Specs**: Verify `>= 2` separate `20A` GFCI countertop circuits, `40–50A / 240V` feed + `>= 5 cm` under-counter cooling for induction, and makeup air if ducted hood `>400 CFM`.
- **Fire & Microwave Height**: Confirm Class ABC/K extinguisher reach and microwave mounted `<= 145 cm` (eye-level max).

## Verification Commands
```bash
# Check kitchen layout/plan files for unresolved placeholders or missing GFCI/CFM specs
rg -n "(TBD|TODO|PLACEHOLDER|recirculating)" *kitchen* *layout* *floorplan* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Range or sink stranded on island without landing space** | Trend-driven 60 cm island cooktop | Pot handles overhang aisle; zero space to set hot pans off burners, causing burn/spill hazards |
| **Recirculating charcoal hood over high-BTU gas** | No exterior wall/roof duct run | Grease aerosolizes onto upper cabinets; NO2, CO, and cooking smoke linger for hours |
| **Dishwasher opens across corner or trash pull-out** | Adjacent base cabinets at 90° | Open dishwasher physically locks trash drawer and sink cabinet simultaneously during cleanup |
| **All countertop outlets on one 15A/20A circuit** | Kettle + air fryer run together | Immediate breaker trip during breakfast rush |
| **Prep sink too far from main range (>3 m)** | Pantry/island forces wide detour | Cook carries dripping produce and boiling pots across high-traffic walkway |
| **Microwave mounted above eye-level (>145 cm)** | Over-the-range or high pantry slot | Removing hot soup bowls at shoulder/face height causes scald spills down forearms |
| **Refrigerator jammed against side wall** | Zero hinge-side spacer (`< 5 cm`) | Door hits wall at 85°; crisper drawers cannot slide out for cleaning or loading |

## Edge Cases
- **Galley Kitchen With Dead End**: Requires `>= 120 cm` aisle width so one person passing behind another opening the oven does not get pinned.
- **Corner Lazy Susan / Blind Cabinet Conflict**: Handles on adjacent drawers collide at 90° corners unless `>= 5 cm` filler strips are modeled at the miter.
- **Induction Cooktop Upgrade on Legacy Gas Wiring**: Requires `40–50A / 240V` circuit (not existing 120V igniter outlet) and `>= 5 cm` air-cooling clearance in the drawer bay directly beneath the glass unit.
- **Compost & Recycling Volume**: Single small under-sink bin overflows daily for cooking households; plan 2–3 bin pull-out (`>= 45 cm` wide cabinet).

## Personas
- **Solo Everyday Cook**: Values `< 2.5 m` sink-to-stove-to-trash tight triangle, `90 cm` unobstructed prep slab, and knife/spice reach within one arm's length.
- **Two-Cook Household**: Requires split prep + cleanup zones, `>= 120 cm` aisle width, and fridge/beverage station outside the hot cooking triangle.
- **Batch Baker / Meal Prepper**: Needs `>= 120 cm` continuous rolling counter, deep drawer storage for stand mixer (`40 cm` clear height), and double-oven/cooling rack staging.
- **Mobility-Aid / Seated User**: Needs knee clearance under sink/prep area (`68 cm` min height), side-hinged wall oven at `75–100 cm`, and front-mounted range controls.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- In galley or L-shaped kitchens, verify that a fully opened dishwasher door leaves at least 36 inches of clear passage and does not block the adjacent trash pull-out or sink stance. Overlapping door arcs force sideways reaching and frequent tripping during cleanup.
- Concentrating wall sockets near the sink forces daily coffee makers and blenders onto wet prep margins with stretched cords. Distribute dedicated GFCI outlets evenly along dry counter landing zones.
- Place the primary waste and compost pull-out directly beneath or adjacent to the main cutting counter between the sink and cooktop. Far-corner bins force dripping scraps to be carried across the floor on every meal.
- When under-sink drains and gas stubs are positioned before final cabinet depths and dishwasher widths are locked, offsets force costly repiping or prevent flush appliance seating. Freeze manufacturer rough-in dimension sheets prior to closing wall framing and inspecting utility stubs.
- Installing ranges or wall ovens directly beside tall pantry cabinets or doorways without heat-resistant landing counter space forces cooks to carry boiling pans across traffic lanes. Reserve clear heat-safe landing space on at least one side of every cooking appliance in kitchen layouts.
