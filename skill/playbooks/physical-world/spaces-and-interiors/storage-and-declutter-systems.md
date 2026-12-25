---
id: physical-world/spaces-and-interiors/storage-and-declutter-systems
pillar: physical-world
subdomain: spaces-and-interiors
tags: [storage, decluttering, shelving, pantry, home-organization]
file_types: ["*.csv", "*.svg", "*storage*", "*shelving*", "*inventory*"]
---

# Domain Playbook: Storage & Declutter Systems

*Covers: Point-of-use storage zoning, shelf depth and load ratings, vertical reach ergonomics, container standardization, seasonal rotation, and daily reset friction.*

## Map
- **Frequency & Reach Tiers**:
  - *Prime Zone* (shoulder-to-hip, `75–145 cm`): daily-use items.
  - *Secondary Zone* (knee-to-ankle & overhead `145–190 cm`): weekly items.
  - *Archive Zone* (`> 190 cm` or deep closets/attic): seasonal/annual gear.
- **Point-of-Use Proximity**: Distance in steps from storage bin to usage site (e.g., vacuum near center of floorplan, wrapping/tools near entry/utility).
- **Structural Container Specs**: Shelf span, bracket stud anchoring, load per linear meter (`kg/m`), clear bin depth vs interior shelf depth, and vertical headroom.
- **Intake & Exit Valves**: Donation/sell staging bin, recycling buffer, and "one-in-one-out" capacity cap per category.

## Simulate
1. **Hands-Full & 10-Second Put-Away Test**:
   - Pick the 5 messiest daily items (shoes, coats, keys, mail, cookware). Count actions required to put each away: `open door + pull bin + unstack lid + insert + close`. Any item needing `> 2 actions` or two hands when arriving full-handed will end up on the counter/floor.
2. **Shelf Sag & Anchor Load Math**:
   - Particleboard `18 mm` spans `> 75 cm` under books/cast iron (`~25–35 kg/m`) will bow visibly within 6 months. Check `span <= 60 cm` for 18 mm MDF/particleboard or `<= 80 cm` for 19 mm plywood/solid wood, and verify drywall toggle vs stud lag (`>= 2 studs` per upright rail).
3. **Depth-to-Visibility Ratio**:
   - Shelves deeper than `35–40 cm` for small goods (pantry cans, toiletries, cables) create a hidden back row that expires or gets double-bought. Verify either pull-out drawers/turntables or `<= 30 cm` stepped risers.
4. **Reset Effort & 80% Fill Rule**:
   - Calculate total item volume vs bin volume. A system filled to `100%` on Day 1 has zero buffer for new groceries/laundry and collapses within 2 weeks. Target `<= 80%` fill capacity with a dedicated `20%` expansion/staging buffer.

## Line-Level & Implementation Checks
- **Bin-to-Shelf Dimension & Fill Cap**: Compare every container's `W x D x H` against clear interior shelf dimensions (`<= 80%` fill cap, zero lip overhang) and verify `<= 2` actions for daily-use items.
- **Shelf Span & Stud-Anchor Load**: Check `18 mm` particleboard spans (`<= 60 cm`) or `19 mm` plywood (`<= 80 cm`), stud-lagged rails (`>= 2` studs) for `>30 kg` loads, and anti-tip straps on units `>120 cm` tall.
- **Reach-Tier & Weight Placement**: Confirm heavy cookware/totes sit below `145 cm` (never overhead) and bottom `15 cm` of closet floor stays clear/wheeled for cleaning.
- **Humidity & Archive Container Match**: Flag cardboard boxes in attics/basements/garages (`>60% RH`); require gasketed PP totes + labels.

## Verification Commands
```bash
# Check storage/shelving CSVs for missing dimensions, weights, or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|#REF!)" *storage* *shelving* *inventory* *.svg 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*storage*.csv')+glob.glob('*shelving*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Buying bins before purging/measuring** | Aesthetic containers ordered on impulse | Bins overhang shelf lip by 3 cm or waste 30% width; unused items stay boxed forever |
| **Deep un-divided shelves (>45 cm)** | Closet or pantry stocked front-to-back | Back 50% becomes invisible graveyard; food expires and duplicate tools get purchased |
| **Heavy items stored above eye level** | Dutch ovens or luggage on 200 cm shelf | Wrist/shoulder strain and drop injury risk when retrieving one-handed |
| **Lidded stacked bins for daily gear** | 3-high opaque totes for shoes or cables | Unstacking friction kills compliance; items pile permanently on top of the stack |
| **Drywall plastic anchors on heavy racks** | Closet rod or pantry rack loaded >30 kg | Anchors pull out of gypsum board, collapsing the entire wardrobe/pantry wall |
| **Zero donation/exit staging zone** | Outgrown clothes or broken gear linger | Clutter recirculates into active drawers or forms permanent hallway piles |
| **Unlabeled opaque storage** | Identical closed boxes across garage/attic | Every retrieval requires opening 4–6 boxes; user re-buys items instead of searching |

## Edge Cases
- **Humidity & Thermal Zones (Attic / Unconditioned Basement / Garage)**: Cardboard wicks moisture and attracts silverfish/mold; batteries, adhesives, and photos degrade above `30°C` or `>60% RH`. Require gasketed PP totes + desiccants or climate-zone reassignment.
- **Top-Heavy Freestanding Shelving Without Anti-Tip Strap**: Tall bookcases (`> 120 cm`) tip forward when bottom drawers open or toddlers/pets climb; must anchor into studs.
- **Oversized Odd-Geometry Gear**: Bicycles, strollers, skis, and vacuum cleaners break rectangular shelf math and need dedicated vertical wall hooks or floor bays (`>= 45 × 120 cm`).
- **Shared Household Naming Mismatch**: One partner's "misc tech" is another's "desk supplies"; require plain-English category labels visible at standing eye level.

## Personas
- **Busy Family of Four**: Needs open-top drop bins at kid height (`50–90 cm`), zero-lid shoe cubbies, and visible labels/icons so kids can reset independently.
- **ADHD / Visual-Memory Organizer**: "Out of sight = out of existence"; requires clear bins, open hooks, shallow single-layer trays, and sub-10-second put-away paths.
- **Collector / Hobbyist**: Needs modular uniform totes, inventory tags, moisture/UV protection, and a hard physical shelf-boundary cap (`"container concept"`).
- **Renter Avoiding Wall Holes**: Needs tension-pole systems, freestanding heavy-base steel racks, and over-door hangers with felt pads to protect paint and trim.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always leave the lowest 15 cm of closet/pantry floor clear or on rolling casters so vacuuming and spill cleanup do not require unloading bottom bins.
- **Storage System Using Opaque Unlabeled Bins**: When household storage packs seasonal items into opaque stackable totes without exterior labels or a bin index, duplicate purchases multiply because items cannot be found; use clear bins or high-contrast exterior labels.
- **Storage Closet High Density Shelf Span Deflection**: Loading heavy storage totes onto un-reinforced particleboard shelving spanning over 36 inches causes structural shelf sagging. Install center support brackets or limit unsupported shelf spans to 30 inches.
- Fit blind-corner lower cabinets with full-extension swing-out trays or lazy-Susan hardware rather than fixed recessed shelves. Deep unlit dead corners force crouching on the floor and leave items forgotten in the back.
- Installing overly deep pantry or utility shelves hides rarely seen staples behind front rows where items expire unnoticed; favor shallower shelves or pull-out baskets so inventory stays visible at one glance.
- Stacking cans and jars four rows deep on fixed 60 cm pantry shelves forces duplicate grocery purchases because rear items vanish completely from sight. Fit full-extension pull-out drawers, tiered risers, or shallow door racks so every item stays visible in one glance.
- Place high-contrast labels on the outward-facing side panel of every stacked storage bin—not solely on the top lid. Top-only labels vanish the moment bins stack inside closets or garage racks.
- Purchasing matching storage bins before purging and categorizing belongings leaves rooms full of mismatched containers that hide unused clutter; discard duplicates first, group keepers by frequency, and measure shelves before buying bins.
- Storing unrelated household items in deep opaque stacked bins forces unstacking entire columns to find one tool and drives duplicate purchases. Use shallow clear bins sized to a single category with front-facing labels and keep frequently used items at waist-to-eye level.
- Use shallow labeled clear bins or rolling pull-out trays inside deep pantry and closet shelves so rear items remain visible in one glance. Deep fixed shelving hides expired goods and triggers duplicate purchases.
- Installing overly deep pantry or closet shelves without pull-out trays hides items stacked behind the front row, driving duplicate purchases and expired food waste. Favor shallow visible shelving or labeled pull-out bins so contents stay inspectable at a glance.
- Running thin particleboard or plywood shelves across wide spans loaded with heavy books invites steady center sagging that bends brackets over months. Add intermediate brackets roughly every 60 to 80 centimeters.
- Packing seasonal items into solid opaque tubs without facing contents labels forces blind unstacking every time one item is needed. Place high-contrast labels on the outward-facing short end of each bin.
- Placing heavy tool or archive totes on upper rack tiers elevates rack center of gravity and risks strain or falling-object injuries. Store densest loads between knee and waist height and anchor tall shelves to studs.
- Standing tall dressers or shelving units freely without stud-anchored anti-tip brackets invites dangerous forward tip-overs when loaded drawers pull open. Anchor every unit over waist height into wall studs.
- When declutter sprints immediately throw away spare hardware, warranties, and original boxes, defective items lose return eligibility with no rollback option. Stage newly purged packaging and questionable items in a dated 30-day holding bin before final disposal or donation.
- Leaving standard corrugated cardboard cartons resting directly on basement or garage slabs absorbs ground moisture by capillary action and supports unseen mold growth inside stored textiles and paper. Switch floor-zone storage to gasketed plastic totes raised on ventilated shelving or pallets.
- When decluttered items lack a dedicated exit bin near the doorway, household members take the path of least resistance and return them to storage shelves; place a labeled outgoing bag by the exit and schedule a fixed weekly drop-off.
- Placing deep storage bins along both sides of a narrow utility corridor silently compresses clear walking width below emergency exit minimums. Enforce a permanent floor-taped minimum 91 cm unobstructed aisle from door to panel.
- Sealing freshly laundered seasonal linens or winter coats inside airtight gasketed plastic tubs before complete drying locks in residual moisture and fosters hidden mildew over months of storage. Air-dry textiles thoroughly for 24 hours and include breathable cotton bags or desiccant packs before sealing.
- Installing narrow shelving or shoe benches in apartment entryways without checking local fire egress minimums narrows exit paths below safe clearance during emergencies. Keep primary exit corridors unobstructed and measure clear pass-through width against local occupancy standards before mounting fixtures.
- Installing heavy utility shelving without matching bracket spacing to structural wall studs causes sudden pull-out failure once dense seasonal bins fill the shelf. Anchor heavy storage frames into verified studs and label each shelf with its maximum distributed weight rating.
- Stacking dense paper archives, paint cans, or canned goods in the center of a long utility shelf exceeds the per-shelf uniform load rating even when total unit weight looks safe, causing sudden collapse. Distribute dense weight across lower shelves directly over upright posts and track each shelf weight limit.
- When adjustable wall shelves are refilled immediately after reorganization without confirming wall-stud fastener and bracket load limits, heavy books or jars pull anchors loose over time. Check rated weight per bracket and place heaviest containers on lower anchored tiers.
- When household supplies are packed into dark opaque bins without high-contrast front labels, residents lose sight of existing stock and repeatedly rebuy identical items until closets overflow. Use clear bins or large printed inventory labels on the front face for every consumable category.
- Loading heavy books or canned goods onto wide particleboard shelves exceeding 80 centimeters between brackets causes gradual creep sagging and sudden bracket pull-out. Keep dense storage on reinforced spans under 60 centimeters or add center vertical supports anchored into wall studs.
