---
id: physical-world/public-and-transit/accessible-and-universal-design
pillar: physical-world
subdomain: public-and-transit
tags: [accessibility, universal-design, ada, ramps, wayfinding]
file_types: ["*.dwg", "*.dxf", "*.svg", "*accessibility*", "*plan*"]
risk_domain: life-safety
---

# Domain Playbook: Accessible & Universal Design

*Covers: Continuous step-free routes, wheelchair turning radii, ramp slopes and landings, reach ranges, tactile/audio/visual wayfinding, sensory rooms, and accessible emergency egress.*

## Map
- **Scope Boundary**: Design-checklist audit only—never replaces a licensed architect, certified accessibility specialist, or AHJ building-code official for ADA/local code compliance.
- **Continuous Accessible Route**: Accessible parking/curb cut -> exterior path -> main (not freight!) entrance -> reception/service counter -> core spaces -> accessible restrooms -> emergency refuge/egress.
- **Horizontal & Vertical Clearances**: Corridor width (`>= 91.5 cm` min, `150 cm` passing), doorway clear opening (`>= 81.5 cm` / `32 in` with door at 90°), knee/toe clearances, and elevator cab size.
- **Slope, Threshold & Surface Spec**: Ramps (`<= 1:12` / `8.33%`), cross-slope (`<= 1:48` / `2%`), beveled door thresholds (`<= 6–13 mm`), and firm slip-resistant surfaces (no deep gravel/shag).
- **Hardware & Reach Envelope**: Forward/side reach (`38–122 cm` / `15–48 in`), single-hand lever/push-bar force (`<= 22 N` / `5 lbf`, zero tight pinch/twist), and auto-door actuators.
- **Multisensory Wayfinding & Quiet Refuge**: High-contrast visual signs (`>= 70%` LRV contrast), Grade 2 Braille + raised tactile characters (`120–150 cm` mounting), hearing loops, and low-sensory quiet room.

## Simulate
1. **Wheelchair / Power-Chair End-to-End Path Trace**:
   - Trace an `80 × 130 cm` (`~30 × 48 in`) occupied wheelchair footprint from curb drop-off to every public function (stage, dining table, restroom stall, checkout counter, exit).
   - Check every 90° turn and restroom/alcove: verify `>= 150 cm` (`60 in`) diameter clear turning circle (or `150 × 150 cm` T-turn) AND verify restroom door swings outward or clears the `76 × 122 cm` transfer floor space completely.
2. **Ramp Slope, Run & Landing Math**:
   - At maximum `1:12` (`8.33%`) slope, a `30 cm` (`12 in`) vertical step requires `3.6 m` (`12 ft`) of ramp run! A `1:4` "short wedge ramp" over a 15 cm curb throws manual wheelchair users backward or bottoms out power-chair anti-tip wheels.
   - Check landings: every ramp needs a flat (`<= 1:48`) `152 × 152 cm` (`60 × 60 in`) top/bottom landing and intermediate landing every `<= 76 cm` (`30 in`) of rise, plus continuous `5 cm` edge curbs and dual-side handrails (`86–96 cm` high).
3. **Door Swing Pull-Side Clearance & Opening Force Test**:
   - Pull-side of a hinged door requires `>= 45 cm` (`18 in`) latch-side wall clearance (`60 cm` for closer-equipped doors) so a wheelchair user can pull the door open without blocking the swing arc with their footrest. Verify interior door opening force `<= 22 N` (`5 lbf`)—heavy fire/exterior doors need power-assisted push-plates (`mounted 86–100 cm` high, outside door swing!).
4. **Emergency Evacuation & Power-Outage Audit**:
   - Elevators lock out during fire alarms! For multi-story buildings, verify `>= 2` fire-rated Areas of Refuge inside stairwells (`>= 76 × 122 cm` per space, not blocking stair flow) with two-way visual + audio intercoms on battery backup AND trained evacuation-chair staff protocol.

## Line-Level & Implementation Checks
- **Clearance & Turning-Circle Dimensions**: Verify every accessible route segment (`>= 91.5 cm` min, `>= 150 cm` passing), doorway clear opening (`>= 81.5 cm`), latch-side pull clearance (`>= 45–60 cm`), and restroom turning circle (`>= 150 cm` unobstructed by door swing).
- **Ramp Slope & Landing Math**: Compute `Rise / Run` on every ramp segment (`<= 1:12` / `8.33%`, cross-slope `<= 2%`), intermediate landing every `<= 76 cm` rise, and `152 x 152 cm` flat landings.
- **Hardware, Reach & Contrast Specs**: Confirm lever/push-bar force (`<= 22 N`), control mounting height (`38–122 cm`), glass contrast bands (`90–100 cm` & `135–150 cm`), and latch-side Braille (`120–150 cm`).
- **Egress Area of Refuge**: On multi-story plans, verify `>= 2` stairwell Areas of Refuge (`76 x 122 cm`) with battery-backed two-way intercoms.

## Verification Commands
```bash
# Check SVG/DXF/plan files for missing accessibility dimensions or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|knob|1:4|1:6)" *layout* *accessibility* *plan* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Accessible route routed past trash/loading dock** | Rear service ramp added after plan | Segregated, locked, poorly lit path fails dignity and often gets blocked by dumpsters/deliveries |
| **Restroom grab bars or sink blocks turn radius** | Compact stall drawn without fixture arcs | Door hits footrest or sink apron blocks `150 cm` turn; toilet paper dispenser mounted out of reach |
| **Pebble/mulch path or steep >1:10 ramp** | Landscaping/aesthetic shortcuts | Manual wheelchair casters sink or chair tips backward; walkers snag on loose stone |
| **Push-button opener placed inside door swing** | Actuator mounted beside hinge/arc | Pressing button causes heavy automatic door to slam directly into the user's wheelchair |
| **Service/POS counter uniformly 110 cm tall** | Standing bar counter without 91 cm lower bay | Seated users and children cannot see screen, sign receipts, or hand over items comfortably |
| **Glass doors without visual contrast bands** | Clear frameless glass at lobby/hall | Low-vision guests walk straight into invisible glass panels; require dual contrast bands (`90–100 cm` & `135–150 cm`) |
| **Heavy manual round doorknobs** | Legacy residential/commercial hardware | Excludes arthritis, limb-difference, and hands-full users; swap to `<= 22 N` levers |

## Edge Cases
- **Adult Changing Table / Companion-Care Restroom**: Standard accessible stalls lack adult-sized changing benches (`>= 180 × 75 cm`) and hoist clearance for users with high support needs; critical in transit hubs, stadiums, and hospitals.
- **Sensory Processing & Migraine Triggers**: Flickering PWM LEDs, high-contrast striped carpet patterns, and `>75 dBA` echoing lobbies disorient autistic/migraine/vestibular guests; include calm neutral finishes and marked quiet alcove.
- **Braille Mounted on Moving Door Leaf**: Mounting tactile room numbers directly on a door risks collision if someone opens it while a blind guest reads it; mount on the **latch-side wall** (`120–150 cm` baseline).
- **Snow, Ice & Leaf Pileups on Curb Cuts**: Even compliant `1:12` curb ramps become impassable walls if plows dump snow ridges at crosswalk mouths.

## Personas
- **Power-Chair User (Heavy Chair ~160 kg)**: Needs `>= 91.5 cm` doorways, true `<= 1:12` gentle ramps, firm pavement, and `>= 150 cm` unblocked turning zones.
- **Blind / Low-Vision Navigator**: Needs consistent cane-detectable edges (`<= 68 cm` overhang hazards), high-LRV contrast nosings on stairs, latch-side Braille, and non-visual elevator floor cues.
- **Arthritic / Older Adult With Walker**: Needs zero-pinch levers, seating rests every `30–45 m` along long concourses, dual stair handrails, and non-glare lighting.
- **Neurodivergent / Sensory-Sensitive Visitor**: Needs predictable pre-visit spatial map, quiet decompression space away from PA speakers/hand dryers, and clear plain-language signage.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify automatic door push-buttons sit outside the door's outward swing arc and latch-side wall clearance is >= 45–60 cm; otherwise a wheelchair user must back into traffic or get struck opening the door.
- **Accessible Doorways With Heavy Self-Closers Blocking Wheelchairs**: Installing standard commercial hydraulic door closers at maximum spring tension creates opening forces exceeding accessibility limits for wheelchair users, parents with strollers, and older adults. Calibrate closer opening force and sweep delay to code maximums and provide power-assist actuators at primary entrances.
- **Curb Ramp Cross-Slope Caster Drift**: Audit sidewalk and curb-ramp cross-slope independently of running slope and keep it within 2 percent; steep cross-slopes pull wheelchair casters and rolling aids sideways toward the street even when the forward grade meets standards.
- **Accessible Building Entrance Ramp Slope Ratio Violation**: Constructing building access ramps with a slope ratio steeper than 1:12 creates dangerous ascent barriers for manual wheelchair users. Enforce a maximum 1:12 ramp slope ratio with intermediate resting landings every 30 feet.
- **Retail Displays Obstructing Accessible Clear Width**: Placing promotional displays, stanchions, or furniture along aisles narrows the accessible route below 36 inches and blocks wheelchair users. Maintain an unobstructed 36-inch minimum clear width and 60-inch turning spaces at all times.
- **Step-Free Accessible Route Locked or Unmarked**: When a public venue provides an elevator or ramp at a side entrance without clear signage or unlocked daytime access, mobility-aid users face dead ends; mark step-free paths at main entrances and verify daily unlock status.
- **Accessible Wayfinding Signs Relying Only on High Wall Placement**: Mounting directional signage high above eye level with glossy laminated finishes creates glare and unreadable angles for wheelchair users, low-vision visitors, and older adults. Position matte high-contrast signs with tactile raised characters and Braille within universal reach heights alongside floor-level cues.
- Designing long continuous sloped ramps without level intermediate landings exhausts manual wheelchair users and creates runaway roll risks on wet days. Break extended elevation rises with flat rest landings, continuous handrails on both sides, and non-slip textured surfaces.
- Installing zero-step flush entrance thresholds without recessed linear channel drains allows wind-driven rain to pool indoors across smooth lobby tiles, turning accessible entries into slip hazards. Pair flush thresholds with covered canopies, recessed channel drains, and slip-resistant entry matting.
- Forcing rigid geometric pedestrian paths in public parks without observing actual human movement results in trampled landscaping (desire paths). Fix: Lay down temporary grass seed and wait to pave secondary walkways until organic foot traffic establishes the optimal routes.
- Installing anti-loitering measures like segmented benches or metal spikes prevents unhoused individuals from sleeping but simultaneously prevents elderly or disabled users from utilizing public seating. Fix: Use inclusive design guidelines that focus on active community engagement rather than hostile exclusionary hardware.
- Adding lanes to an existing highway to reduce peak-hour congestion temporarily relieves traffic, but ultimately increases total volume due to induced demand. Fix: Invest in high-capacity, dedicated right-of-way multi-modal transit networks (BRT or light rail) instead of expanding highway capacity.
- Over-tensioned hydraulic closers on interior restroom or corridor doors make manual opening difficult for wheelchair users, elders, and caregivers with strollers; calibrate closer spring tension to accessible force limits during periodic facility checks.
- Constructing entry ramps steeper than standard 1:12 slope limits or omitting level turning landings at direction changes creates tipping hazards for wheelchair users. Verify running slope, cross slope, handrail continuity, and flat landing dimensions during site design.
- When event organizers place free-standing banners or supply tables inside circulation lanes, clearances fall below safe wheelchair and stroller widths; verify unobstructed 36-inch minimum aisles end to end before doors open.
- Transitioning pedestrian curb ramps directly onto active driveways without raised tactile domes removes essential underfoot cues for blind or low-vision walkers. Install high-contrast detectable warning tiles.
- When event signs, cones, or vendor pallets rest on curb ramps or tactile paving, step-free routes vanish for mobility-aid users; walk the entire exterior approach on setup day to verify unobstructed 36-inch minimum clearance.
- Fitting high-tension hydraulic door closers on accessible entryways without calibrated opening force or push-plate actuators blocks wheelchair and stroller users independently entering buildings. Test opening force against accessibility limits and verify power-assist controls.
- Verify interior accessible entry doors use lever handles or power-assist openers tuned to low opening force rather than stiff spring closers or round knobs. Heavy closers block wheelchair users and visitors carrying packages.
- Setting decorative planters, umbrella stands, or bins next to entry door handles removes maneuvering clearance needed by mobility-aid users pulling doors open. Keep latch-side approach zones completely unobstructed.
- When exterior accessible ramps receive smooth glossy paint without grit additives, light rain turns them dangerously slick for shoes and wheels alike; apply non-slip textured coating or abrasive strips across the surface.
- Installing heavy pneumatic storefront doors with high closing resistance and no power-assist push plate makes independent entry impassable for wheelchair users, parents with strollers, and visitors carrying deliveries. Keep opening force within accessible standards and mount low-height power-assist actuators clear of the door swing arc.
- When hydraulic closers pull exterior doors shut too aggressively, step-free entrances still block users with limited upper-body strength; adjust closer tension to accessible opening limits or install a low-energy automatic opener.
- Pouring smooth flush concrete curb ramps with zero detectable warning domes removes underfoot cues separating sidewalks from active vehicle lanes for blind pedestrians. Install high-contrast truncated-dome tactile warning strips across every curb cut intersecting vehicular traffic.
- Checking only the main ramp gradient while overlooking flat landings at turns and doors creates unsafe slopes where mobility devices must maneuver. Include level turning landings at top, bottom, and direction changes.
- Building elevated entry ramps with a handrail on one side only denies balanced bilateral grip for users descending with mobility aids or weak sides. Install continuous sturdy handrails along both ramp edges.
- Pair every flush sidewalk curb ramp with high-contrast detectable warning tactile domes running the full ramp width. Smooth level transitions without tactile cues prevent cane users and low-vision pedestrians from detecting where pedestrian zones meet active vehicle lanes.
- When room signs with Braille sit centered high on doors or far overhead, visitors cannot feel labels safely as doors open; mount tactile plaques beside the latch side at consistent reachable height.
- Publishing step-free transit directions without checking live elevator-outage alerts strands wheelchair users and stroller riders mid-journey; verify station lift status ahead of departure and note the nearest alternate accessible stop.
- Route temporary event power and audio cables inside beveled ADA-rated low-profile ramps or overhead drops rather than loose gaffer tape across main corridors. Exposed cords snag wheels, canes, and strollers.

- Design accessible ramp runs at a maximum 1:12 running slope (1:48 max cross slope), 36-inch minimum clear width measured between handrails, 30-inch max rise per run, and 60-inch level landings at turns and ends per ADA Section 405.
