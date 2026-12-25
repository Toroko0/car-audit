---
id: physical-world/public-and-transit/venues-wayfinding-and-crowd-safety
pillar: physical-world
subdomain: public-and-transit
tags: [crowd-safety, wayfinding, egress, venues, event-ops]
file_types: ["*.dwg", "*.dxf", "*.svg", "*.csv", "*venue*", "*egress*"]
risk_domain: life-safety
---

# Domain Playbook: Venues, Wayfinding & Crowd Safety

*Covers: Ingress/egress throughput math, crowd density thresholds, pinch-point elimination, sightline wayfinding signage, emergency evacuation, and weather/power contingencies.*

## Map
- **Scope Boundary**: Structural crowd-flow audit only—never replaces the Authority Having Jurisdiction (AHJ), fire marshal, or licensed crowd-safety/structural engineer signoff on occupant loads and egress.
- **Perimeter & Arrival Screening**: Transit/parking drop-off -> ticket scan -> bag/security check -> plaza decompression before main doors.
- **Circulation Spines & Cross-Flows**: Main concourses, stair/escalator landings, restroom/concession queues, and stage/field viewing bowls.
- **Egress & Life-Safety Network**: Marked exit doors, crash-bar hardware, exterior assembly zones (`>= 30 m` clear of structure), and emergency vehicle fire lane (`>= 6 m` wide).
- **Wayfinding Hierarchy**: Decision-point signs (`overhead >= 2.4 m` above crowd heads), progressive disclosure ("Gates A–D ->"), high-contrast pictograms, and staff/marshal stations.
- **Utility & Weather Resilience**: Backup emergency lighting (`90 min` battery), PA voice-evac intelligibility, lightning/high-wind shelter thresholds, and water/medical stations.

## Simulate
1. **Ingress vs Egress Flow Rate Math**:
   - Typical pedestrian flow capacity: flat corridor `~65–80 persons/min/meter` of clear width; stairs `~45–55 persons/min/meter`; ticket/security lane `~12–20 persons/min/lane`.
   - Simulate `2,000` attendees arriving in the final `20 min` (`100 pax/min`): requires at least `6–8` active scan lanes (`100 / 15`) plus `>= 15 m` fenced queue depth so crowds do not back onto active roadways.
   - Simulate sudden end-of-show or emergency egress: everyone leaves at once (`3–5×` ingress rate). Verify total unobstructed exit width meets code (`typically >= 5 mm per occupant` on level doors, `>= 7.6 mm` on stairs) and NO turnstile/barrier narrows the exit path.
2. **Crowd Density & Crush-Risk Thresholds**:
   - Normal comfortable flow: `<= 2 persons/m²`.
   - Slowed shuffling: `3–4 persons/m²`.
   - Critical crush/crowd-collapse threshold: `>= 5–6 persons/m²`. Flag any converging funnel (e.g., two `6 m` concourses merging into one `3 m` exit tunnel or bar queue crossing exit ramp).
3. **2.4-Meter Sightline & Zero-Context Signage Walkthrough**:
   - Walk the venue at `1.6 m` eye level in a packed crowd: floor-level or waist-high A-frames disappear behind shoulders! Verify primary directional signs hang `>= 2.4 m` clear above floor, use `>= 10 cm` letter height per `30 m` viewing distance, and sit BEFORE every fork/staircase.
4. **Sudden Storm / Power-Outage Evacuation Drill**:
   - Trigger heavy rain + `65 km/h` gusts or grid outage at peak occupancy. Verify PA system sits on UPS/generator, outdoor tents/trusses have certified ballast/wind-evac triggers, and exit paths stay lit (`>= 10 lux`) without tripping on loose cable ramps.

## Line-Level & Implementation Checks
- **Egress Width & Density Math**: Verify total clear exit door width (`>= 5 mm/occupant` level, `>= 7.6 mm/occupant` stairs), `>= 15 m` fenced pre-door queue buffer, and peak concourse density `<= 2–3 persons/m²` (never `>= 5/m²` funnel).
- **Concession & Bar Queue Orientation**: Confirm merch/bar queues run parallel to concourses—never perpendicular across egress spines—and zero dead-end pockets exist near stages.
- **Overhead Signage & Emergency Lighting**: Check primary signs (`>= 2.4 m` height, `>= 10 cm` letters per `30 m`), `90-min` battery emergency lighting (`>= 10 lux`), and PA-interlock audio mute on fire alarm.
- **Fire Lane & Outward Panic Hardware**: Verify `>= 6 m` unobstructed ambulance/fire lane and outward-swinging panic bars on all occupied exit doors.

## Verification Commands
```bash
# Check venue/egress CSVs and layout files for missing capacity/width calculations
rg -n "(TBD|TODO|PLACEHOLDER|#REF!)" *venue* *egress* *layout* *.svg 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*venue*.csv')+glob.glob('*egress*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Merch/bar queue perpendicular to concourse** | Concession booth faces main hallway | Waiting line cuts across 70% of walkway, spiking local crowd density past 4 pax/m² |
| **Locked or blocked secondary fire exits** | Staff chaining doors to stop gate-crashers | Turns manageable alarm into fatal crush trap at the single open main entrance |
| **Wayfinding placed at eye height (<1.8 m)** | Posters on walls or easel stands | Completely invisible once >50 people fill the hall; attendees stall at forks blocking flow |
| **Ticket check right against entry doors** | Zero outdoor plaza buffer (`< 3 m`) | Queue spills into street traffic or traps early arrivals inside cold rain outside doors |
| **Dead-end standing zone near stage/bar** | Single entry/exit choke around VIP rail | Panic surge pushes crowd against rigid barrier with no lateral pressure relief |
| **Outward-bound crowd meets incoming wave** | Back-to-back sessions in same hall | Counter-flow stalls doorway completely; turnaround schedule slips 25+ min |
| **Unmarked step or dark cable ramp in exit** | Dim atmospheric event lighting | Mass tripping hazard during simultaneous post-show exit rush |

## Edge Cases
- **Inward-Swinging Historic Venue Doors**: Violate panic-egress physics under crowd pressure (crowd pins door shut); require hold-open pins during occupied hours or panic-bar outward retrofit.
- **Strobe Lighting & High SPL (>100 dBA) During Announcements**: Emergency evacuation orders cannot be heard over DJ bass unless audio interlock automatically mutes show PA when fire/voice-evac triggers.
- **Restroom Ratio Skew by Event Demographic**: Standard 50/50 fixtures fail at female-skewed or beer-heavy events, creating 20-minute queues that spill into main concourses; add portable/convertible stalls at `>= 1 per 75` peak attendees.
- **Heat & Hydration Bottlenecks**: Outdoor summer events with `1` water refill station per `2,000` people trigger heat exhaustion spikes; target `1` tap per `250–350` attendees.

## Personas
- **First-Time Attendee**: Has zero mental map; relies entirely on overhead pre-fork signs, clear gate numbering, and visible uniformed staff.
- **Wheelchair / Low-Vision Guest**: Needs step-free companion seating with unobstructed sightline when crowd stands, tactile/high-contrast step nosings, and non-stair emergency refuge/evac plan.
- **Safety Marshal / Event Ops Lead**: Needs unobstructed radio/line-of-sight corridors (`back-of-house ring`), instant access to utility shutoffs, and clear `6 m` ambulance lane.
- **Concession / Crew Runner**: Needs BOH service corridor separated from GA crush so ice/keg carts never push through dense standing crowds.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always separate ingress security screening from the outer sidewalk/curb by at least 15 m of fenced queue buffer, and never place concession/merch queues perpendicular to a primary egress concourse.
- **Converging Egress Counter-Flow Bottleneck**: Separate inbound and outbound wayfinding flows during peak dismissal and avoid routing multiple exit streams into a shared narrow choke point; converging signage creates counter-flow jams and raises crush risk well before total exit capacity is reached.
- **Venue Egress Chokepoints From Merch or Ticket Booths**: Placing merchandise tables or ticket queues inside primary venue exit corridors creates dangerous crowd bottlenecks during peak egress. Separate queuing zones from exit paths and keep egress widths fully unobstructed.
- **Venue Directional Signage Sightline Height Obstruction**: Placing directional wayfinding signs below 2.2 meters in high-density event venues allows crowd sightline blockage. Position wayfinding signage overhead above maximum crowd height.
- **Event Venue Missing High-Contrast Exit Wayfinding**: When a crowded venue places exit signs only at eye level where standing crowds block sightlines, egress slows dangerously during peak dispersal; mount illuminated overhead directional signage visible above crowd height.
- **Venue Wayfinding Emergency Exit Signage Sightline Occlusion**: When installing venue wayfinding and emergency exit signage, hanging temporary banners or stage lighting below exit sign sightlines obscures emergency egress routes during low-light events; mandate 3D sightline clearance audits for emergency signage.
- Staging long entry queues along exposed sun-baked pavement without shade tents or water stations creates preventable medical incidents during summer events. Add canopy cover and hydration access for expected waits.
- Routing both arriving and departing crowds through the same narrow lobby corridor produces deadlocks during intermissions and emergencies; designate clearly signed separate one-way entry and exit lanes with staffed pinch points.
- Funneling rapid barcode-scan guests through the same single lane as ticket pickups and ID exceptions halts entire event entry lines. Separate fast-scan lanes from a dedicated side troubleshooting desk.
- Mounting directional egress signage strictly at standing eye level leaves signs completely blocked once crowd density rises, funneling attendees into familiar entrance bottlenecks. Install high-visibility overhead illuminated exit markers visible above crowd sightlines along all primary paths.
- Mount illuminated, battery-backed overhead exit markers above head height and keep full egress paths unobstructed by decorative drapes or stanchions. Ground-level tape arrows disappear instantly during dense standing crowds or power outages.
- Pair directional floor arrows with elevated overhead hanging banners positioned well above crowd eye-line inside high-density venues. Ground-level stickers disappear instantly once standing attendees pack corridors.
- Relying on adhesive directional floor arrows to steer guests through packed lobbies or transit concourses fails completely once foot traffic covers the floor plane. Pair ground guides with high-contrast overhead suspended signage visible above standing crowds.
- Mounting small directional exit signs flush along walls gets completely blocked whenever dense crowds stand near doorways or structural columns. Hang high-contrast illuminated signage overhead at continuous sightline angles visible across full room depth from every standing zone.
- Leaving free bottle-fill fountains unlabeled on event maps pushes warm crowds into jammed paid concession lines and slows safe hydration. Pin clear water-drop icons on main corridor maps.
- Adding temporary check-in desks, stanchions, or promo banners inside exit paths shrinks clear egress width below occupant load limits. Verify unobstructed exit path widths before doors open.
- Placing directional signage exclusively at chest or eye level makes arrows invisible once standing crowds fill corridors. Pair eye-level markers with high-contrast illuminated overhead signs.
- Hanging temporary event banners or sponsor drapes along sightlines obscures illuminated emergency exit signs during crowded evacuations; inspect exit-sign visibility from every primary aisle after rigging decor and before opening doors.

- Keep every exit route free of permanent or temporary storage, maintain at least 28 inches clear width at all points (scaling wider for occupant load), and ensure exit doors open from the inside without keys, tools, or special knowledge per 29 CFR 1910.36 and 1910.37.
- Sizing exit concourses for each hall independently overflows shared corridors into dangerous crush density when adjacent events end at the same minute. Stagger event curtain calls by at least fifteen minutes and model combined peak occupant discharge against total shared exit width.
- Converting doorway capacity limits between regional building codes without adjusting for metric rounding leaves exit corridors undersized during peak evacuation. Calculate egress width directly in the local jurisdiction unit system and apply a safety margin above minimum clear width.
- Leaving secondary event egress doors on default keyed or thumb-turn latches requires occupants to fumble with locks during low-visibility evacuations. Inspect every designated exit route before doors open to confirm single-motion unlatched outward opening.
- Keeping venue turnstiles locked in ingress-only mode when early departures begin forces exiting visitors into stalled lobbies before staff unlock exit lanes. Tie lane-reversal timing to live occupancy thresholds and assign dedicated attendants to flip gates before egress peaks.
- Backup exit signs that take several seconds to restore illumination leave dense crowds disoriented in sudden blackouts. Test transfer delay under load quarterly and replace batteries exceeding rated switchover limits.
- Relying on muted matte tape to mark step edges or cable ramps vanishes under dim concert or conference lighting, triggering trip cascades. Use high-contrast photoluminescent or reflective nosing along every elevation change and verify visibility at show lighting levels.
- Suspending temporary truss banners or directional signs below minimum corridor headroom creates head-strike hazards and traps fleeing crowds during smoke or panic conditions. Keep all overhead obstructions and hanging signage at least 2134 mm above the finished floor along exit routes.
