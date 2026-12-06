---
id: physical-world/public-and-transit/commutes-and-multimodal-transit
pillar: physical-world
subdomain: public-and-transit
tags: [commute, transit, multimodal, cycling, route-planning]
---

# Domain Playbook: Commutes & Multimodal Transit

*Covers: Door-to-door time budgets, transfer buffer math, micromobility/bike storage and charging, weather/darkness fallbacks, luggage/gear carry friction, and single-point transit failures.*

## Map
- **End-to-End Chain**: Origin prep & lockup -> first-mile leg (walk/bike/scooter) -> primary trunk leg (rail/bus/ferry/carpool) -> transfer node -> last-mile leg -> destination stow/shower/charge.
- **Transfer & Headway Nodes**: Station entrance-to-platform walk time, ticket/tap gate queues, platform side changes, and off-peak headway intervals.
- **Gear & Vehicle Staging**: Bike lockup (U-lock rack vs indoor cage), folding bike/scooter fold footprint, commuter backpack load (`<= 10–15%` body weight), and rain shell stowage.
- **Safety & Visibility Envelope**: Protected bike lanes vs high-speed arterial merges, intersection left-turn exposure, well-lit night stops, and winter ice/puddle crossings.
- **Contingency & Fallback Matrix**: Backup route for missed transfer, storm/heatwave mode switch, and late-evening post-service cutoff plan.

## Simulate
1. **Realistic Door-to-Door Time Audit (Not App Optimism)**:
   - Sum every hidden segment: `elevator/lockup (3 min) + first-mile walk/ride + station stairwell/gate (3 min) + average wait (0.5 × headway) + trunk ride + transfer walk (4 min) + transfer wait (0.5 × headway2) + last-mile + badge/lockup (4 min)`.
   - A "22-minute train ride" often totals `52 minutes` door-to-door with `12–15 min` variance!
2. **Transfer Buffer & Missed-Connection Cascade**:
   - Check the tightest transfer: if Bus A arrives at `:14` and Express Train B departs at `:17` (`3 min` buffer) with `20 min` headway on Train B, a single 4-minute traffic light delay adds `+20 min` to the commute. Verify transfer margin `>= 2×` normal walk time or `>= 6–8 min` on unreliable surface feeder buses.
3. **All-Weather & Darkness Gear Walkthrough**:
   - Simulate `5°C` driving rain at `18:30` (dark) carrying a `16-inch` laptop + gym clothes: verify waterproof pannier/pack (`IPX4+` or rain cover), front `>= 400 lumen` + rear `>= 50 lumen` USB-C lights, fenders (no skunk-stripe mud up work slacks), and dry towel/shoe swap at office.
4. **Vehicle / Bike Theft & Transit Policy Check**:
   - Check transit agency rules for peak-hour full-size bikes (`often banned 07:00–09:30 / 16:30–19:00`), e-bike UL-2849 battery certification rules, and destination lockup (`street rack overnight = high theft` vs `secure card-access bike room` or `folding bike under desk`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Scheduling against best-case app ETA** | Ignoring station stairs, lights, and wait time | Chronic 10–15 min tardiness to 09:00 meetings whenever a single light or elevator lags |
| **Tight feeder transfer to infrequent trunk** | 3-min connection to 30-min train | One stalled bus triggers a 30-minute domino delay; user abandons transit for car |
| **Heavy backpack on 30-min summer bike ride** | Wearing 7 kg laptop pack on spine | Sweat-soaked work shirt, shoulder strain, and higher center of gravity on wet turns |
| **Leaving high-value e-bike on street rack** | Cable lock or single U-lock outside station | Frame stripped or angle-grinder theft within weeks; destroys reliability of first-mile leg |
| **No wet-weather or late-night Plan B** | Returning past 22:30 or in heavy storm | Last bus ended at 22:00 or bike lane flooded; forced expensive surge-priced rideshare |
| **Full-size bike on peak commuter rail** | Unchecked peak-hour boarding bans | Conductor denies boarding at platform, stranding rider during rush hour |
| **Dead lights / flat tire without patch kit** | Zero redundancy in commuter pouch | Evening puncture 5 km from home leaves rider walking in dark without reflective gear |

## Edge Cases
- **Winter Freezing Rain & Road Salt**: Wet rim brakes lose `50%+` stopping power; road brine seizes unlubed chains in 48 hours and black ice hides on shaded steel bridge decks. Require disc brakes + wet lube + storm transit fallback trigger.
- **Split-Custody / Daycare Pickup Window**: Rigid `17:30` hard-cutoff pickup cannot tolerate `30-min` headway cascading failures; build a `+20 min` buffer or reserve faster direct-mode fallback on pickup days.
- **Subterranean Tunnel / Zero-Signal Navigation**: Real-time bus/train arrival apps fail underground; cache offline schedules and physical platform transfer maps.
- **E-Scooter Small-Wheel Pothole Hazard**: `8–10 inch` solid tires catch violently on `>4 cm` pavement lips, trolley tracks, and wet steel road plates; audit surface continuity along entire route.

## Personas
- **Daily Office Hybrid Commuter (3 days/wk)**: Wants `< 45 min` predictable door-to-door time, wrinkle-free office clothes (panniers or locker), and effortless rain fallback.
- **E-Bike All-Season Rider**: Needs UL-certified removable battery charging at desk, full fenders, hydraulic disc brakes, and indoor secure cage/folding frame.
- **Caregiver / Time-Critical Parent**: Needs zero-miss arrival reliability (`99%` on-time within `5 min`), hands-free cargo/pannier capacity, and seamless backup if trunk line stalls.
- **Late-Shift / Night Transit Rider**: Prioritizes well-lit busy transfer hubs, verified late-night headway `< 20 min`, and safe last-mile walk `< 400 m`.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always price a multimodal commute using `0.5 × headway` per wait plus `3–4 min` per station vertical/gate transition; "20-minute" rail legs regularly take 45–55 minutes door-to-door.
