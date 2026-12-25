---
id: physical-world/public-and-transit/retail-stores-and-customer-flow
pillar: physical-world
subdomain: public-and-transit
tags: [retail, store-layout, customer-flow, pos-queue, merchandising]
file_types: ["*.dwg", "*.dxf", "*.svg", "*floorplan*", "*merch*"]
risk_domain: life-safety
---

# Domain Playbook: Retail Stores & Customer Flow

*Covers: Entrance decompression zones, right-hand drift paths, gondola aisle widths, checkout queue spill, fitting-room sightlines, restocking access, and shrinkage control.*

## Map
- **Scope Boundary**: Merchandising and circulation audit only—never replaces the AHJ or fire marshal for fire-exit clearances, ADA aisle widths, or occupancy limits.
- **Threshold & Decompression Zone**: First `1.5–4.5 m` inside entrance where shoppers adjust from outdoor light/speed; avoid critical promo signs or narrow bottlenecks here.
- **Primary Loop & Power Walls**: Counter-clockwise right-hand drift aisle (`>= 120–150 cm` clear) leading past focal walls, feature tables, and high-margin impulse zones.
- **Checkout & Queue Buffer**: POS counter, impulse bay, bagging/wrapping surface, and serpentine/linear queue lane clear of main aisles and entry doors.
- **Back-of-House & Receiving**: Delivery dock/alley door -> staging rack -> tagging table -> floor cart path (never crossing peak POS queue).
- **Loss Prevention & Sightlines**: Convex mirrors/staff line of sight from POS to high-shrink categories, exit EAS gates, and fitting-room attendant check-in.

## Simulate
1. **Stroller & Two-Cart Bypass Math**:
   - Standard shopping cart or double stroller width is `60–75 cm`. Two shoppers passing comfortably require `150 cm` (`60 in`) main aisle width; secondary aisles require `>= 110 cm` (`44 in`) minimum (`91.5 cm` absolute ADA floor). If seasonal dump bins shrink an aisle below `95 cm`, shoppers abandon the aisle ("butt-brush effect").
2. **Peak-Hour POS Queue Spill Walkthrough**:
   - Assume peak arrival `R` customers/min and checkout service time `T` min/customer across `C` open registers (`capacity = C / T`). At `1.2 × capacity` Saturday surge, calculate queue tail length (`0.75 m` per person/cart). Verify the tail does NOT block the front entrance, apparel racks, or accessible restroom corridor.
3. **Opening/Closing Restock & Cash-Drop Drill**:
   - Trace rolling stock U-boats (`60 × 150 cm`) from backroom to furthest shelf and trace trash/cardboard bailer runs. Verify no `>90°` tight turns (`< 110 cm`) jam pallet jacks or rolling racks.
4. **Diurnal Window Glare & Night Security Lighting**:
   - Check storefront glass reflection at noon (interior looks dark/closed unless interior vertical wall wash exceeds `~1000 lux` near window) and 21:00 exterior vestibule illumination.

## Line-Level & Implementation Checks
- **Decompression & Aisle Widths**: Verify `>= 3.0 m` unobstructed entry decompression zone, `>= 150 cm` main loop aisle, `>= 110 cm` secondary aisles (`>= 91.5 cm` ADA floor), and `>= 112 cm` fire-exit paths.
- **Queue-Tail & BOPIS Separation**: Compute peak POS queue length (`0.75 m/person`) and confirm it does not cross entry doors or main loop; check separate BOPIS pickup shelf.
- **Sightline & Wet-Entry Safety**: Confirm POS faces entry/high-shrink bays without blind corners, and `>= 3.0 m` walk-off mat (`<= 6 mm` beveled edge) sits inside entrance.
- **U-Boat & Restock Path**: Trace `60 x 150 cm` stock cart turns from receiving door to floor (`>= 110 cm` turns).

## Verification Commands
```bash
# Check retail floorplans/merchandising files for unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER)" *layout* *floorplan* *merch* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Merchandise table inside first 1.5 m** | Discount bin placed right inside door | Entering shoppers walk right past without seeing it and bottleneck behind strollers |
| **Checkout counter facing away from entry/aisles** | Cashier back turned while bagging | Unattended floor blind spots raise shoplifting shrink and leave entering customers unacknowledged |
| **Queue spilling across main walkway** | Narrow front-end near entry door | Waiting shoppers block incoming traffic; arriving customers leave thinking store is over capacity |
| **Aisles packed to <90 cm with floor clip-strips** | Over-merchandising narrow store | Shoppers feel crowded, avoid bending for lower shelves, and knock fragile stock off hooks |
| **Blind-corner fitting rooms / high shelves** | Unmonitored alcove near fire exit | High theft/tag-dumping zone and zero staff awareness of occupancy or medical emergencies |
| **Zero delivery/parcel staging zone** | Boxes stacked in customer aisles | Slip/trip liability, blocked ADA routes, and cluttered brand perception |
| **Glare-blinded storefront display** | Unlit window mannequins against bright street | Storefront reads like a dark mirror from sidewalk during daytime foot traffic |

## Edge Cases
- **Rainy-Day Umbrella & Wet Tile Slip Hazard**: Smooth porcelain tile inside door turns slick immediately; require `>= 3 m` walk-off scraper/absorbent mat recessed or beveled (`<= 6 mm` edge).
- **Online Order / BOPIS Pickup Counter**: Merging 10-second pickup drivers into a slow 5-minute full-cart checkout line frustrates both groups; carve a dedicated pickup shelf near the threshold.
- **Pop-Up Seasonal Floor Reset**: Holiday gift tables often encroach on required `112 cm` fire-exit egress paths; mark permanent floor tape or brass studs for maximum fixture footprint.
- **Sensory-Sensitive / Wheelchair Reach**: Top hooks `> 135 cm` exclude seated shoppers unless staff call-button or mirrored lower facing exists.

## Personas
- **Parent With Double Stroller**: Needs `>= 120 cm` turns, automatic/light entry door, and zero fragile glass displays at `50–80 cm` toddler-grab height.
- **Express Grab-and-Go Shopper**: Wants clear category wayfinding visible from entry, direct path to staples, and dedicated self-checkout or BOPIS rack.
- **Store Associate on Solo Shift**: Needs direct sightline from POS to entry door and high-value bays, hands-free headset, and locked storage reachable in `< 15 s`.
- **Browser / Destination Shopper**: Lingers at focal vignettes; needs warm (`3000K`, `CRI >= 90`) accent lighting and uncluttered space to step back `1.5 m` to view displays.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always leave at least a 3 m unobstructed decompression runway inside the front doors before the first focal display or directional sign.
- **Retail Store Display Floor Clearance Clearance Restriction**: Positioning promotional floor displays within primary retail store aisles narrowing width below 36 inches restricts wheelchair access. Maintain a minimum 36-inch continuous clear path along primary shopping aisles.
- **Retail Checkout Queue Blocking Main Traffic Aisle**: When a retail floor plan places the checkout queue perpendicular to the main entrance aisle without stanchion lanes, peak-hour lines block browsing shoppers; orient queue lanes parallel to walls with clear bypass clearance.
- Spacing promotional display racks strictly for single walking shoppers blocks wheelchairs, strollers, and carts from turning around inside aisles; keep primary circulation aisles wide and free of floor dump bins.
- Placing checkout counters directly opposite the main entrance causes peak-hour queues to spill across entry doors and deter incoming shoppers; orient queuing lanes parallel to side walls with clear entry decompression space.
- Letting checkout lines back up directly into the front doorway decompression zone blocks incoming shoppers and discourages walk-in browsing during busy hours. Route queue stanchions parallel to interior walls away from the entrance threshold with clear sightlines to available registers.
- Routing peak checkout lines straight across the front entrance traps arriving shoppers behind waiting customers and prompts immediate walk-outs. Keep the first few meters inside the door clear with serpentine queue stanchions.
- Locating cash wraps directly across narrow entry aisles without a defined serpentine queue lane lets weekend lines spill across main merchandise paths and block browsing shoppers. Mark clear queue boundaries keeping primary aisles unobstructed.
- Cramming promotional endcaps right inside the first two meters past front doors hits shoppers while their eyes are still adjusting to indoor light and slows entry flow. Keep the entry decompression zone open and place hero merchandising just past the threshold along right-hand sightlines.
- Positioning promotional racks or dense signage directly inside storefront doors crowds the decompression zone where visitors slow down and adjust lighting, causing doorway congestion and ignored offers. Keep the first several meters clear of fixtures so shoppers transition smoothly into main aisles.
- Position retail fitting-room entries within natural staff sightlines along main circulation aisles with clear lighting and item-count signage. Hidden rear corridors degrade customer assistance while increasing unmonitored inventory loss.
- Relying on loose curtain panels with no exterior occupancy cue leads waiting shoppers to tug curtains open on occupied stalls. Fit clear red-green indicator latches on fitting room doors.
- Keep a clear landing pad beside retail payment counters for bags, wallets, and receipts rather than packing every square inch with impulse merchandise. Crowded point-of-sale counters slow checkout speed and cause dropped items.
- Route waiting checkout queues along a dedicated parallel serpentine lane clear of entrance doors and popular shelf bays. Straight-line queues spilling across aisles block browsing shoppers and reduce impulse discovery.
- Placing popular daily essentials above comfortable reach forces shoppers to wait for staff ladders and excludes shorter or seated customers. Keep core SKUs stocked inside waist-to-eye reach zones.
- Mounting glossy dark signs straight behind reflective exterior glass turns storefront hours and promos into mirrors during bright daylight. Use matte high-contrast prints or exterior vinyl decals.
- Packing promotional floor displays tightly at aisle intersections shrinks turning space below the 1525 mm accessible turning circle, trapping strollers and mobility devices during peak traffic. Reserve unobstructed turning clearances at every dead-end aisle and cross-junction.
- When floor plans omit lock-release and swing specs on retail exit doors, hardware defaults can keep doors locked or inward-swinging and trap evacuees. Explicitly require outward-swinging panic bars with fail-safe release tied to fire alarms and clear egress width.
- Reusing right-hand entry layouts unchanged in left-hand-traffic markets places hero displays against natural shopper drift and cuts first-turn visibility. Match entry decompression runways and power-wall placement to local traffic-flow norms and verify with footfall counts.
- Incentivizing fast shelf replenishment during peak foot traffic tempts staff to park wheeled stock carts inside primary aisles and exit routes. Enforce a clear-aisle policy that stages carts in side bays or shifts heavy restocking to off-peak windows.
- Staging promotional pallets in secondary aisles during an overnight floor reset leaves emergency exit paths narrowed when opening-shift delays prevent clearing boxes before doors unlock. Require a signed pre-open aisle-clearance walk before unlocking customer entrances and stage overflow stock strictly inside back-of-house bays.
- Adding freestanding anti-theft pedestals inside an otherwise compliant doorway narrows the clear passage width and blocks mobility aids or strollers during peak traffic. Anchor pedestals outside the clear opening width and verify unobstructed approach clearance.
- When restocking carts wider than half the aisle width enter dead-end corridors during open hours, shoppers and mobility users cannot pass or exit safely; restrict bulky replenishment to off-peak windows and keep minimum unobstructed exit clearance at every aisle junction.
- Rolling tall replenishment carts into narrow aisles during peak shopper hours halts browsing flow and encourages walkouts. Shift heavy restocking outside peak traffic windows and stage only compact totes mid-day.
- Placing displays or promotional bins inside the outward swing arc of stockroom or exit doors silently creates collision hazards and egress bottlenecks. Mark clear floor zones around every door sweep and keep fixtures well outside the required exit access width.
- Narrowing dead-end retail alcoves below a 1525 mm turning diameter traps wheelchair and stroller users against merchandise racks. Maintain at least a 1525 mm clear circular turning space or T-turn at dead-end aisles and fitting-room vestibules.
