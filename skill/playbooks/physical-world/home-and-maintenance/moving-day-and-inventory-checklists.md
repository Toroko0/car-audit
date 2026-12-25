---
id: physical-world/home-and-maintenance/moving-day-and-inventory-checklists
pillar: physical-world
subdomain: home-and-maintenance
tags: [moving, logistics, inventory, packing, relocation]
file_types: ["*.csv", "*.md", "*inventory*", "*moving*", "*checklist*"]
---

# Domain Playbook: Moving Day & Inventory Checklists

*Covers: Volume and truck sizing, elevator/curb/parking reservations, fragile and hazmat exclusions, box labeling taxonomy, utility overlap, and Day-1 first-night survival boxes.*

## Map
- **Pre-Move Purge & Cube Estimate**: Room-by-room inventory, furniture disassembly list (hardware bagged + taped to frame!), and total volume (`m³` / `cu ft`) vs truck/pod sizing.
- **Access & Building Permits**: Origin + destination service elevator holds, loading-zone/curb permits, stair/turn clearance check for largest items, and COI (Certificate of Insurance) for movers.
- **Exclusion & Hand-Carry Vault**: Hazmat banned from moving trucks (propane, paints, Li-ion banks, bleach), irreplaceable documents/jewelry/Rx, and pets/plants transport.
- **Labeling & Zone Mapping**: Color-coded destination room labels on **two adjacent box sides** (not top!), weight limits (`<= 18–20 kg` per box), and priority "Open First" marking.
- **Utility & Handover Loop**: 2-day utility overlap (water/electric/internet), meter-reading photos, old-home walk-through + key drop, and Day-1 tool/cleaning/bedding kit.

## Simulate
1. **Truck Volume & Box Weight Math**:
   - Typical studio/1BR = `~12–18 m³` (`15–16 ft` truck); 2BR = `~22–30 m³` (`20 ft` truck); 3–4BR house = `~40–55 m³` (`26 ft` truck). Under-sizing a truck forces an extra 4-hour shuttle trip or leaving furniture on the curb at 18:00.
   - Box weight discipline: never pack books into large `4+ cu ft` wardrobe/linen boxes (`>40 kg` splits cardboard bottom and blows movers' backs); books go strictly into small `1.5 cu ft` (`<= 18 kg`) boxes!
2. **Doorway, Elevator & Stair-Turn Geometry Check**:
   - Measure the 3 largest rigid items (sofa length/diagonal, king mattress/box spring, tall fridge/dresser) against destination hallway width, stair headroom, and elevator cab diagonal (`door height × width + interior height`). King box springs often do NOT bend around 90° residential stairwell landings (`split-king twin XL foundations` required).
3. **Move-Day Timeline & Elevator Window Stress Test**:
   - Simulate 2 hours of unexpected traffic or slow packing: if origin elevator slot is `09:00–12:00` and destination elevator closes at `17:00`, a late load leaves the entire household sleeping on empty floors while a loaded truck sits overnight in an unsecured street lot (high theft risk!). Verify `>= 24-hr` packing completion BEFORE crew arrival and overlap lease keys by `>= 2–3 days` where possible.
4. **First-Night & Unpacking Triage Walkthrough**:
   - At `21:00` exhausted with 60 stacked boxes, can you shower, make the bed, brush teeth, charge phones, brew morning coffee, and assemble the bed frame without opening 15 random boxes? Verify a dedicated **"Open First / Car-Carry" kit** travels in your personal vehicle!

## Line-Level & Implementation Checks
- **Cubic Volume & Truck-Size Match**: Sum estimated item/box `m³` (or `cu ft`) against truck capacity (`15–16 ft` = `~18 m³`, `20 ft` = `~28 m³`, `26 ft` = `~45 m³`); flag `<15%` volume margin.
- **Box Weight & Hazmat Tagging**: Verify book/heavy-item boxes are capped at `1.5 cu ft` (`<= 18 kg`) and propane, paint, bleach, Li-ion banks, passports, and Rx are tagged `NO_TRUCK` / `CAR_CARRY`.
- **Clearance & COI Gate**: Confirm doorway/stair-turn dimensions for largest furniture items, origin/destination elevator windows, and building COI lead time are populated.
- **First-Night & Hardware-Bag Line**: Verify `"Open First"` survival box and `"screws taped to frame"` appear for every disassembled bed/table.

## Verification Commands
```bash
# Check moving inventory CSVs for missing room/weight/carry-mode fields
rg -n "(TBD|TODO|PLACEHOLDER|\[ \])" *inventory* *moving* *checklist* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*inventory*.csv')+glob.glob('*moving*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Still packing loose drawers on moving morning** | "We'll finish the kitchen before 09:00" | Moving crew stands idle at `$200/hr` or refuses unboxed loose items; misses elevator window |
| **Labeling boxes only on top flap** | Stacked 4-high in destination room | Must unstack entire columns to find coffee maker, towels, or bed bolts |
| **Furniture screws tossed in mystery Ziploc** | Disassembling beds/tables hastily | Hardware lost in bottom of random box; family sleeps on floor mattresses for 3 days |
| **Loading propane, paint, or passports on truck** | Packing garage/desk drawers blindly | DOT violation/fire hazard in hot trailer; passports unreachable for 10 days on cross-country van |
| **Same-day utility shutoff / transfer overlap** | Cutting origin power at 08:00 AM | Cleaning crew works in dark with dead outlets; new place lacks water/Wi-Fi on arrival night |
| **Skipping building COI & elevator booking** | Showing up at condo lobby unannounced | Building super blocks movers at lobby door; forced weekday reschedule + storage fees |
| **Overweight large boxes (>25 kg) & weak tape** | Single strip of cheap clear tape on bottom | Box bottom blows out mid-stairwell, shattering dishes or injuring carriers |

## Edge Cases
- **Cross-Country Van Line Binding Estimate Traps**: Non-binding weight estimates double on delivery day if inventory omitted garage/patio/attic items; demand binding not-to-exceed quotes based on live video/in-person walkthrough and inspect mover's USDOT/licensing status (never pay huge broker deposits!).
- **High-Humidity / Multi-Day Storage Condensation**: Packing damp laundry, fridge interiors (`defrost & dry 48 hr ahead!`), or indoor plants inside sealed moving pods breeds severe mildew within 72 hours.
- **Refrigerator Compressor Oil Settling**: Laying a fridge flat during transport drains compressor oil into cooling coils; must stand upright `>= 4–12 hours` before plugging in at destination.
- **Smart-Home / Lease Tech Handover**: Unpairing smart locks, thermostats, garage remotes, and fiber ONTs before leaving prevents locking out new owners or paying `$300` unreturned-modem penalties.

## Personas
- **DIY Rental-Truck Mover With Friends**: Needs all boxes taped/stacked by front door night before, furniture pads (`24–48` blankets!), 2-wheel hand truck + 4-wheel furniture dolly, and ratchet straps for tiers.
- **Full-Service Urban Condo Mover**: Needs building COI (`10 days` lead), reserved freight elevator pads, strict COI address wording, and personal vehicle carry for valuables/laptops/meds.
- **Long-Distance / Interstate Relocator**: Needs 7–14 day delivery-window survival kit (air mattress, folding chairs, basic pot/pan, work monitor), Apple AirTags/trackers inside high-value crates, and high-value transit valuation coverage (`not $0.60/lb default!`).
- **Family Moving With Young Kids & Pets**: Needs pet kept at daycare/friend's house on load day (doors propped open!), kids' comfort bedding packed last / unloaded first, and instant outlet-cover safety sweep at new home.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always tape disassembled furniture bolts directly to the underside/frame inside a labeled zip bag, label boxes on two adjacent vertical sides, and carry the First-Night Kit + documents + meds in your own car rather than the moving truck.
- **Moving Truck Household Load Weight Distribution Flaw**: Loading heavy household furniture and appliances entirely on one side of a moving truck causes vehicle handling instability. Distribute heavy cargo weight evenly along truck floor centerline.
- **Moving Day Boxes Labeled Only by Generic Contents**: Writing vague labels like misc or kitchen on moving boxes leaves crews stacking heavy fragile cartons in wrong rooms and forces hours of unpacking searches. Label at least two sides with destination room, priority tier, and numbered inventory index while keeping a first-night essentials bag separate.
- **Moving High-Value Items Without Pre-Move Condition Photos**: Handing furniture or appliances to movers without timestamped pre-move photos and serial numbers makes transit-damage claims nearly impossible to prove. Photograph high-value items before loading and note existing condition on the bill of lading.
- **First-Night Essentials Buried in Unlabeled Moving Boxes**: Packing chargers, toiletries, medications, and basic tools into standard moving boxes without color-coded labels forces exhausted unpacking on the first night. Pack a dedicated clearly marked first-night bag and keep it in your personal vehicle.
- **Moving Front-Load Washer Without Shipping Bolts Damages Drum**: Transporting a front-loading washing machine without reinstalling the manufacturer transit bolts allows the heavy inner drum to slam against the housing and snap suspension struts. Reinstall transit bolts before moving.
- **Moving Day Delayed by Unbooked Freight Elevator and Utility Overlap**: Scheduling movers without reserving the building's freight elevator or overlapping electricity, water, and internet transfers by at least 24 hours strands crews and leaves the new home without power. Book freight elevators and overlap utilities at least one week ahead.
- Canceling electricity, water, or internet at the old residence on moving morning leaves cleaning crews in darkness and delays final walkthrough inspections. Schedule shutoffs for the day after closing or handover and overlap internet installation at the new address ahead of arrival.
- Dropping bed-frame bolts, TV wall-mount screws, and shelf pins into generic junk boxes turns furniture reassembly in a new home into frustrating hardware-store hunts. Seal each item's fasteners inside a labeled zip bag taped directly to its main panel or packed in one clearly marked tools box.
- Reinstall manufacturer shipping bolts into front-load washing machine drums before loading onto moving trucks and remove them prior to first cycle. Unsecured drums slam internal suspensions during transit.
- When box cutters, hex keys, and screwdrivers ride inside general stacked cartons, assembling beds and opening boxes stalls late on move-in night; keep a compact tool pouch inside the personal car kit.
- When packing dense books or tools into large cartons, boxes tear mid-carry and cause lifting injuries; restrict heavy items exclusively to small reinforced boxes and tape bottom seams in a cross pattern.
- Writing vague words like misc or kitchen on a single top face forces movers to stack boxes blindly and leaves essentials buried for weeks after arrival. Label destination room, priority tier, and brief contents on two adjacent side faces plus a numbered essentials-first box kept separately.
- When writing box contents solely on top flaps, stacking immediately hides every label and slows unloading; write the destination room and key items on at least two vertical sides of every carton.
- Loading toiletries, chargers, bedding, and basic tools early into moving trucks buries them behind heavy furniture, exhausting households after long unload days. Transport one clearly labeled first-night essentials box inside a personal vehicle.
- Arriving at high-rise apartments with a loaded moving truck without reserving the freight elevator and protective pads triggers long idle mover charges; book elevator lock-off slots two weeks ahead of move day.
- Pack one clearly marked open-first essentials box holding chargers, toiletries, basic tools, medications, and bedding that travels inside your personal vehicle rather than the moving truck. Buried basics turn the first night into exhausting box digging.
- Labeling cardboard boxes strictly with generic room names hides essentials needed the first night such as chargers, linens, and kettle; number every box, label two adjacent sides, and pack one clearly marked first-night essentials bin.
- Dragging appliances and dressers straight across bare hardwood during tight turns gouges finishes and forfeits rental deposits. Stage felt sliders and cardboard runner paths before lifting begins.
- When first-night necessities like medications, chargers, linens, and basic tools ride inside standard moving boxes, arriving late forces exhausted rummaging; pack one clearly labeled first-night tote and transport it personally.
- When dishware or glass cartons leave empty top or side space, boxes crush under stacks and items collide in transit; pack tightly with cushioned dividers so nothing shifts when gently shaken.
- Packing dense books, tools, or dishes inside extra-large cartons overwhelms cardboard seams and risks lifting injuries on stairways. Pack heavy items strictly in small book boxes and put linens in large ones.
- Labeling packed cartons only with generic contents rather than target room names forces movers to pile everything in the entryway. Print bold destination-room tags on at least two sides of every box.

- Assuming standard hallway and elevator widths accommodate sofas, mattresses, or tall wardrobes causes moves to stall at the loading dock under hourly crew billing. Measure the narrowest doorway, turn radius, and freight elevator cab height diagonally before booking movers and confirm disassembly plans.
- Surrendering keys before capturing timestamped room photos and meter readings removes proof of move-out condition, exposing tenants to disputed deposit deductions. Complete a full room-by-room video walkthrough and utility meter snapshot at least one hour before key handover.
- When movers load oversized sofas or dressers based only on room floor dimensions, narrow stairwell turns and low elevator doors halt unloading on moving day and incur extra hourly fees. Measure door frames, stair landings, and elevator interiors before finalizing truck plans.
- Ordering or hauling rigid sofas and dressers without measuring narrow stair landings, elevator cabs, and interior doorway widths stops moving crews at the threshold. Measure both clear opening width and diagonal turning clearance across every pinch point at least one week before moving day.
