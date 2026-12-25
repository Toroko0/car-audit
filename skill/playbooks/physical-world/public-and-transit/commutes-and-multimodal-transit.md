---
id: physical-world/public-and-transit/commutes-and-multimodal-transit
pillar: physical-world
subdomain: public-and-transit
tags: [commute, transit, multimodal, cycling, route-planning]
file_types: ["*.gpx", "*.csv", "*commute*", "*route*"]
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

## Line-Level & Implementation Checks
- **Door-to-Door Segment Sum**: Verify every leg row includes lockup/elevator (`3–4 min`), gate/platform walk (`3–4 min`), and `0.5 * headway` wait time; flag schedules using raw transit-app ride times.
- **Transfer Slack & Missed-Headway Check**: Check `Transfer_Buffer >= max(6 min, 2 * Platform_Walk)` on bus-to-rail transfers; flag `<4 min` connections onto `>= 20 min` headway trunks.
- **Bike/E-Bike Policy & Lockup Line**: Verify peak-hour boarding bans, UL-2849 e-bike certification, and indoor/cage destination storage (never overnight street rack).
- **Weather & Darkness Gear**: Confirm `>= 400 lm` front / `>= 50 lm` rear lights, fenders, waterproof pack, and rain/late-night Plan B route.

## Verification Commands
```bash
# Check commute/route CSVs for missing transfer buffers or unresolved leg durations
rg -n "(TBD|TODO|PLACEHOLDER)" *commute* *route* 2>/dev/null || true
# Validate GPX route files if present
python3 -c "import glob, xml.etree.ElementTree as ET; [ET.parse(f) and print('OK:', f) for f in glob.glob('*.gpx')]"
```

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always price a multimodal commute using `0.5 × headway` per wait plus `3–4 min` per station vertical/gate transition; "20-minute" rail legs regularly take 45–55 minutes door-to-door.
- **Multimodal Commute Plans Ignoring Transfer Walk Time**: Building rail-to-bus or bike-share commute schedules using posted arrival timestamps without platform-to-stop walking and signal-wait buffers causes repeated missed transfers on minor delays. Add a realistic door-to-door transfer margin and bookmark one reliable fallback route for peak disruption windows.
- **Scheduled vs Variance Transfer Buffers**: Size multimodal transfer buffers using empirical late-arrival percentiles (for example p90) rather than scheduled timetable gaps; relying on nominal headways turns minor upstream rail delays into missed low-frequency feeder connections.
- **GTFS Realtime Trip ID Reuse**: Pair GTFS-realtime trip_id updates with start_date parameters to prevent vehicle tracking collision on recurring daily schedules.
- **Multimodal Transit Static GTFS Feed Expiration Drift**: Planning commuter transit routes using static GTFS schedules without parsing GTFS-RT delay updates causes missed bus-to-train transfers. Integrate real-time GTFS-RT delay feeds into route planning algorithms.
- **Unbuffered Multimodal Transit Transfer Windows**: Scheduling a multimodal commute around a 3-minute bus-to-rail connection leaves zero margin for traffic or platform walking, turning minor delays into missed hourly departures. Plan at least a 10-minute transfer buffer or a backup leg.
- **Multimodal Commute Assuming Zero-Delay Transfers**: When a daily commute or transit itinerary schedules a rail-to-bus or ferry transfer under five minutes without checking headway frequency, minor delays trigger 30-minute waits; pad transfers with at least one headway buffer.
- Committing to daily bike-share or scooter segments without planning compact rain layers and lockable helmet storage turns minor weather shifts into canceled commutes and surge-priced rideshares. Keep a packable shell and spare dry shoes at the destination office and verify shelter coverage at transfer stops.
- When securing commuter bicycles through a removable front wheel alone, opportunistic thieves detach the frame quickly; thread the primary U-lock through both the solid frame and rear wheel anchored to a fixed rack.
- Verify covered, well-lit station racks compatible with rigid U-locks and check transit bike-aboard peak-hour restrictions before committing to bike-and-rail commutes. Thin cable locks invite rapid station theft.
- When multi-leg transit plans rely on tight one-minute scheduled transfers, routine signal delays cascade into missed low-frequency departures; build at least five to eight minutes of slack at every transfer node.
- Following automated bike-navigation routes blindly after dark ignores temporary unlit roadwork and curb-drop detours; ride a daylight recon check on unfamiliar segments and pack high-visibility front and rear lights.
- When optimizing a commute route solely for dry summer days, long waits at unsheltered stops break down during storms; identify covered nearby hubs or bring a compact packable umbrella in the work bag.
- Pair primary rail or highway commutes with one pre-mapped alternate transit mode or departure buffer for high-stakes appointments like flights, exams, or medical visits. Single-corridor trips fail completely when one track or bridge incident halts flow.
- Relying on a single rail line or tight bus transfer without a pre-mapped alternate route or bike-share fallback leaves commuters stranded on routine service disruptions. Verify one realistic backup leg and real-time alert subscription for high-stakes morning commutes.
- When scouting a new transit commute exclusively at midday, poorly lit evening crossings and unmonitored stops go unnoticed until late shifts; test the exact return route after dusk before committing to it.
- Planning multimodal commutes around exact scheduled arrival times leaves zero cushion for single-bus delays, turning minor congestion into missed rail departures; pad transfer nodes by one headway interval during peak hours.
- When relying on empty transit cards or spotty station ticket kiosks during peak rush hours, long queues cause missed departures; enable auto-reload or top up balances the evening prior.
- Chaining train and bus legs with zero slack assumes on-time arrival and ignores platform walking time. Add explicit headway-aware transfer buffers when scheduling strict arrival commitments.
- Combining cycling legs with transit without verifying covered, high-visibility racks at transfer stations stalls morning commutes during peak fullness. Scout rack capacity and folding-bike boarding rules beforehand.
- Building stroller or accessible transit trips strictly on nominal station maps overlooks frequent maintenance elevator outages that block transfers. Check live accessibility alerts and map one backup stop beforehand.
- Tapping a physical card in the morning and a phone wallet in the evening splits trips across distinct tokens and prevents automatic daily fare capping. Tap one consistent payment method across every leg.
- Positioning directional exit and transfer boards parallel to stair landings makes them unreadable to exiting crowds approaching straight ahead. Hang perpendicular double-sided blades at major decision forks.
- Walking straight to a station assuming normal headways ignores unplanned signal failures or track maintenance closures occurring ahead of departure. Check live official transit agency status feeds ten minutes prior to leaving and bookmark one parallel alternate line.
- Planning rail-to-bus commutes off nominal timetable arrival minutes leaves zero margin for minor delays or platform-exit queues, turning two-minute slips into half-hour waits on low-frequency routes. Add transfer buffers scaled to downstream headway frequency and keep one alternate backup route saved.
- When a commuter accepts a navigation app's default fastest detour onto an express or outer-zone line using a single fare card, silent zone surcharges cancel the expected daily fare cap. Check operator fare boundaries before tapping in during service disruptions and keep a separate pass rule for express alternates.
- When a transfer window looks safe during peak hours but falls near end-of-service, a minor three-minute delay turns into an overnight stranded wait with no backup train. Treat the final scheduled departure as a hard deadline with an extra twenty-minute safety margin and a pre-priced rideshare fallback.
