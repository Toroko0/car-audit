---
id: physical-world/public-and-transit/parking-loading-docks-and-site-access
pillar: physical-world
subdomain: public-and-transit
tags:
  - parking-lots
  - loading-docks
  - truck-aprons
  - fire-lane-access
  - site-circulation
file_types:
  - "*.md"
  - "*.txt"
  - "*.csv"
  - "*parking*"
  - "*dock*"
  - "*loading*"
  - "*apron*"
---
# Domain Playbook: Parking, Loading Docks & Site Access

*Covers: Commercial and multifamily parking lot geometry, accessible (ADA) stall and curb-ramp placement, EV charging stall clearances, delivery/loading dock apron depth and truck turning radii, dock levelers and vehicle-restraint interlocks, pedestrian/forklift separation, stormwater drainage/ice control, site lighting uniformity, and emergency fire-lane access.*

## Map
1. **Vehicle Envelopes & Turning Radii**: Plot the largest design vehicle (WB-67 semi, box truck, fire apparatus, trash hauler) swept path from curb cut through apron, drive aisle, and dock or stall—including vertical clearance for canopies, bollards, and overhead doors.
2. **Dock & Material-Handling Safety**: Inventory dock height vs. trailer bed range, dock-leveler lip engagement, wheel-chock/vehicle-restraint interlocks, door seals, dock bumpers, and interior forklift staging buffers.
3. **Pedestrian, Accessible & EV Zones**: Trace step-free accessible routes from ADA stalls (with van-accessible 8-ft aisles) to entrances without crossing active drive lanes, plus EV cable-reach zones, bollard crash protection, and transformer/conduit routing.
4. **Drainage, Lighting & Emergency Access**: Verify sheet-flow grading away from dock pits and building thresholds, catch-basin placement away from pedestrian paths, glare-free night lighting uniformity, snow-storage piles that do not block sightlines, and unobstructed 20-ft+ fire-lane turnarounds.

## Simulate
- Run a peak-shift 18-wheeler arrival while two adjacent bays are occupied and a customer car is parked near the apron corner: can the driver back straight in without swinging into public lanes or clipping the building?
- Simulate a trailer creeping forward (or departing early) during forklift unloading: what physical interlock prevents the forklift from dropping into the dock gap?
- Test a heavy rainstorm or winter freeze followed by a 02:00 fire-truck response: do dock pits stay pumped dry, are fire lanes free of overflow parking and snow mounds, and is signage readable in low light?

## Line-Level & Implementation Checks
- **Apron Depth & Swept Paths**: Verify semi-trailer docks provide adequate unobstructed apron depth (typically `>= 120–135 ft` from dock face for 53-ft trailers where possible) and confirm swept-path diagrams rather than static straight-line sketches.
- **Trailer Restraint & Lockout**: Confirm every active dock pairs a powered vehicle restraint (or documented chock-and-gladhand lockout) with red/green interior/exterior signal lights interlocked to the leveler.
- **Accessible & EV Clearances**: Verify ADA van stalls include marked access aisles feeding directly to flush curb ramps, and EV chargers/bollards do not pinch stall doors, wheelchair routes, or vehicle turning arcs.
- **Drainage & Fire-Lane Compliance**: Confirm dock wells include sloped trench drains with oil/debris interceptors and working sumps, and fire lanes maintain unobstructed width, turning radius, and enforceable markings.

## Verification Commands
```bash
# Scan site/parking/dock plans for missing apron depth, unrestrained docks, blocked fire lanes, or missing drainage/ADA
rg -ni "(TBD|TODO|no chock|no restraint|no curb ramp|blind corner|snow pile|drainage tbd|shared dock)" *parking* *dock* *loading* *apron* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Undersized dock apron depth** | Straight-line stall sketches ignoring 53-ft tractor-trailer backing arcs | Trailers jackknife into public streets, clip parked cars, and stall receiving |
| **Uninterlocked dock departure** | Forklifts load trailers secured only by verbal radio or driver honor system | Early pull-away drops forklift and operator straight off the dock lip |
| **ADA route across active drive lane** | Accessible stalls painted far from entrances or dumping into truck lanes | Wheelchair users forced into blind reversing traffic and steeper curb grades |
| **EV bollards pinching stalls** | Retrofitting chargers/pipes straight into stall noses without lengthening stalls | Damaged doors/bumpers, blocked walkways, and tripping cables across paths |
| **Low-spot dock pit without sump** | Negative driveway slope funneling storm runoff directly toward recessed dock doors | Flooded dock levelers, ruined electrical seals, and ice sheets on ramps |
| **Fire lane absorbed by staging/snow** | Pallets, dumpsters, overflow cars, or plowed snow banks stacked in red zones | Emergency apparatus cannot reach hydrants or turn around during fires |

## Edge Cases
- **Low-Deck Step-Van vs. Standard 48-inch Dock**: Facilities designed solely for 48–52-inch semi beds leave parcel/courier vans unable to align safely with standard dock levelers; designate separate grade-level bays or scissor-lift transitions for mixed fleets.
- **Overnight Trailer Idle & Acoustic Spill**: Loading docks placed beside residential buffers or office windows without acoustic barriers, shore-power plugins, or curfew signage generate sleep disruption complaints and fines.
- **Wheel-Creep on Hydraulic vs. Mechanical Levelers**: Mechanical levelers with worn hold-down springs can pop up unexpectedly during light loading or fail to track air-ride trailer bounce; schedule cyclic tension checks and document safe operating bed-height differentials.
- **Pedestrian Blind Corners at Overhead Doors**: Foot traffic exiting beside active rollup doors collides with reversing trucks or exiting forklifts; install physical guardrail pinch points, convex mirrors, painted walkways, and flashing exit beacons.

## Personas
- **Site Civil Engineer / Architect**: Validates swept paths, stormwater grading, ADA geometry, fire-lane turnarounds, and pavement structural loads.
- **Warehouse / Logistics Manager**: Needs fast, safe dock turn times, clear staging lanes, mixed-fleet compatibility, and zero early-departure incidents.
- **Emergency Responder / Safety Officer**: Demands unobstructed fire-lane access, clear hydrant sightlines, pedestrian segregation, and dependable winter traction.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When recessed loading dock driveways slope downward toward the building without a full-width trench drain and redundant sump pump, heavy rain floods dock leveler pits, corrodes electrical interlocks, and freezes into black-ice ramps overnight; grade approach runoff into an intercepted trench drain with high-water alarm before pouring the apron.
- When dock loading relies solely on verbal driver agreements or loose wheel chocks without a physical vehicle-restraint lock and interior/exterior red-green light interlock, premature trailer pull-away ("dock walk/creep") drops forklifts and operators off the dock edge; enforce locked trailer restraints or gladhand lockouts paired with interlocked status signals.
- When site plans size parking lots and loading aprons strictly with static rectangle dimensions instead of actual design-vehicle swept-path arcs, 53-ft semis and fire apparatus cannot complete backing or turnaround maneuvers once adjacent stalls are filled; run swept-path templates with parked-stall obstacles before fixing curb islands.
- When EV chargers or protective steel bollards are retrofitted into existing parking stall noses without adding cord-management clearance or preserving ADA access-aisle widths, charging cables become trip hazards and mobility-device users are forced into active vehicle lanes; model charger pedestals, bollards, and wheel stops against real stall length and step-free curb-ramp paths.
