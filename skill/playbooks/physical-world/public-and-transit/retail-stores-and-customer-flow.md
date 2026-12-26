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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Incentivizing fast shelf replenishment during peak foot traffic tempts staff to park wheeled stock carts inside primary aisles and exit routes. Enforce a clear-aisle policy that stages carts in side bays or shifts heavy restocking to off-peak windows.
- Placing popular daily essentials above comfortable reach forces shoppers to wait for staff ladders and excludes shorter or seated customers. Keep core SKUs stocked inside waist-to-eye reach zones.
- Keep a clear landing pad beside retail payment counters for bags, wallets, and receipts rather than packing every square inch with impulse merchandise. Crowded point-of-sale counters slow checkout speed and cause dropped items.
- Relying on loose curtain panels with no exterior occupancy cue leads waiting shoppers to tug curtains open on occupied stalls. Fit clear red-green indicator latches on fitting room doors.
- Placing displays or promotional bins inside the outward swing arc of stockroom or exit doors silently creates collision hazards and egress bottlenecks. Mark clear floor zones around every door sweep and keep fixtures well outside the required exit access width.
- **Retail Checkout Queue Blocking Main Traffic Aisle**: When a retail floor plan places the checkout queue perpendicular to the main entrance aisle without stanchion lanes, peak-hour lines block browsing shoppers; orient queue lanes parallel to walls with clear bypass clearance.
- Mounting glossy dark signs straight behind reflective exterior glass turns storefront hours and promos into mirrors during bright daylight. Use matte high-contrast prints or exterior vinyl decals.
