---
id: operations-and-logistics/events-and-travel/weddings-and-private-events
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [weddings, private-events, vendors, timeline, catering]
file_types: ["*.xlsx", "*timeline*", "*vendor*", "*seating*"]
---
# Domain Playbook: Weddings and Private Events

*Covers: Weddings, milestone celebrations, private dinners, vendor coordination, rain plans, guest logistics, and day-of execution.*

## Map
- **Master Vendor & Load-In Matrix:** Verify every vendor (venue, caterer, florist, DJ/band, photo/video, rentals) has confirmed arrival window, parking/dock rules, power requirements, and final balance due dates.
- **Day-Of Decision Authority:** Confirm a single non-host Coordinator/Producer holds final day-of authority and vendor contacts so the hosts/couple are never fielding vendor crisis calls.
- **Guest Experience Flow:** Trace invitation/RSVP -> hotel block -> transport -> arrival/ceremony -> cocktail hour -> seating/dinner -> speeches -> late-night exit.
- **Weather & Venue Pivot Plan:** Verify an explicit `T-48h` / `T-4h` rain, wind, or extreme-heat pivot trigger with tent/indoor capacity matching the exact seated guest count.
- **Dietary, Accessibility & Kid/Elder Care:** Map RSVPs for allergies, wheelchair routes, restroom distance, acoustic volume limits, and quiet rooms.

## Simulate
- **Catering & Bar Throughput Math:** Compute `Bar Lines = Guests / 75` (2 bartenders per 120 guests minimum; otherwise cocktail-hour queues exceed 18 minutes) and `Restrooms = 1 stall per 35–40 guests` for peak intermission load. For plated dinner, verify kitchen plating rate (`~40–60 plates / 10 min`) so first table isn't finished before last table is served.
- **Photo & Transit Buffer Test:** Walk the timeline between ceremony end, family portraits, travel to reception, and grand entrance: add `+30%` slip buffer (`45 min` photo block needs `60 min`; `20 min` city shuttle needs `35 min` with loading/unloading).
- **Rain-Plan Capacity & Reset Audit:** If the rain backup moves guests into the dinner tent/hall, trace where guests stand *during* the 45-minute room flip from ceremony chairs to dinner tables without standing in the rain.
- **Vendor Cutoff & Overtime Simulation:** Check venue sound curfew (`22:00` or `23:00`), rental pickup window (same night `00:30` vs. next morning), and vendor meal counts (never forget crew meals for photo, DJ, coordinator!).
- **Single-Point Failure Check:** Simulate DJ laptop crash, missing rings/vows, or cake delivery 45 min late; verify offline playlist backup, designated ring holder, and flexible speech order.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Host as day-of coordinator | Couple/host answers vendor setup calls in morning | Hosts spend celebration troubleshooting missing ice and floral deliveries |
| Optimistic travel & photo math | 15-min ceremony-to-dinner gap with group photos | Dinner sits cooling under heat lamps for 45 min; guests grow hangry |
| Undersized bar/buffet staffing | 1 bartender or 1 buffet line for 160 guests | 35-minute drink/food queues stall speeches and clear the dance floor |
| Unworkable rain "flip" | Backup uses same indoor room with nowhere to hold guests | 150 guests stand awkwardly in a hallway while staff move 20 tables |
| Forgotten vendor meals & breaks | 10-hour contract with zero dinner scheduled for photo/DJ | Exhausted crew misses key moments or contractually walks for meal break |
| Hidden venue teardown curfew | Venue requires 100% cleared by 23:30 sharp | Drunk guests and frantic family haul centerpieces to cars at midnight |
| Unconfirmed power for band/truck | Food truck or live band trips venue's single 20A circuit | Music and kitchen lights cut out mid-reception |

## Edge Cases
- **Uninvited plus-ones / seat crashers:** Guest brings un-RSVPed partner or child; requires 2–4 flexible "buffer seats" and backup place settings at non-VIP tables.
- **Noise ordinance / decibel meter cutoff:** Outdoor estate venue enforces strict 75 dB limit at property line at 21:30, shutting down live band early.
- **High-conflict family seating:** Divorced relatives or estranged guests seated with colliding sightlines or consecutive speech mic access.
- **Remote estate cell dead zone:** Rideshares (Uber/Lyft) refuse pickup at 23:30 in rural area, leaving 40 guests stranded without pre-booked shuttles.
- **Severe allergy cross-contamination:** Buffet/passed hors d'oeuvres lack verbal + printed allergen tags for shellfish/peanut allergies.

## Personas
- **Elderly / Mobility-Limited Relative:** Needs shaded seating, short flat path from drop-off to ceremony/restroom, and table away from speaker subwoofers.
- **Day-Of Coordinator (Hired at T-30d):** Reads timeline cold; tests whether vendor phone numbers, final payments, tipping envelopes, and load-in maps are self-contained.
- **Lead Caterer / Banquet Captain:** Needs exact allergy table map, toast timing cues, and clear dish-clearing signals before speeches.
- **Out-of-Town Guest:** Arrives with zero local context; tests hotel shuttle schedule, dress-code clarity (e.g., grass heels warning), and parking directions.
- **Venue Manager:** Enforces noise curfews, open-flame rules, confetti bans, and strict load-out times; tests deposit-forfeiture risks.

## Line-Level & Implementation Checks
- **Vendor Sheet Completeness:** Verify every vendor row lists `arrival_window`, `dock_or_parking`, `power_amps`, `final_balance_due`, `crew_meals`, and `day_of_phone` routed to the non-host Coordinator.
- **Bar & Restroom Capacity Math:** Confirm `Bartenders >= ceil(Guests / 75)` (min 2 per 120 guests) and `Restrooms >= ceil(Guests / 40)` for peak intermission load.
- **+30% Photo & Shuttle Buffer:** Check ceremony-to-dinner timeline gaps include `+30%` slip margin (e.g., 45m photo block -> 60m; 20m shuttle -> 35m).
- **Rain-Plan Holding Zone:** If rain backup reuses the ceremony/dinner room, verify an explicit covered holding zone exists for guests during the 45-min room flip.
- **Curfew, Decibel & Load-Out Alignment:** Confirm band/DJ end time precedes venue noise ordinance/curfew and teardown window (`<= 23:30`) has assigned crew (not hosts).
- **Allergens, Buffer Seats & Late Transit:** Verify `2–4` un-assigned buffer seats, printed allergen tags on all passed/buffet items, and pre-booked late-night shuttles in rural zones.

## Verification Commands
```bash
# Flag unconfirmed vendor details, missing phone numbers, or TBD timeline slots
rg -n "TBD|TODO" *timeline* *vendor* *seating* *.md *.csv 2>/dev/null || true

# Check vendor CSV for missing load_in_time, day_of_phone, or crew_meal_count
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["vendor"] for x in r if not x.get("load_in_time") or not x.get("day_of_phone") or not x.get("crew_meal_count")]; print("Incomplete vendor rows:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require a dedicated holding zone (covered patio, gallery, or lounge) whenever the rain plan relies on flipping the same room from ceremony to dining.
- Put tipping envelopes, final vendor contact sheet, and marriage-license/ring responsibility on a non-host point person 48 hours prior.
- **Private Event Timeline Missing Vendor Load-In Buffers**: When a private event schedule stacks floral, catering, and AV setup into the same single hour without staggered load-in windows, vendors block dock access and push ceremony start times late; assign staggered dock slots with 30-minute buffers.
- **Outdoor Private Events Without Contracted Rain Backup**: Confirming an outdoor event venue without a contracted indoor backup room or tent hold leaves guests exposed to last-minute weather cancellations. Secure a written rain-plan hold with a clear 72-hour weather-call deadline.
- Telling caterers, florists, and DJs to arrive at the same generic setup hour blocks freight elevators and delays room flips right before guests walk in. Stagger explicit vendor arrival slots, loading-dock directions, and contact phone numbers inside one shared production sheet.
- Verify exact weather-cancellation, tent-backup, and reschedule credit terms in writing before paying deposits on outdoor private venues. Verbal assurances vanish once severe storms threaten event weekend.
- Delaying outdoor-to-indoor weather fallback decisions until the morning of the event strands rental crews and risks wet AV equipment. Agree on a firm go-no-go forecast cutoff 24 to 48 hours ahead.
- Finalizing evening reception timelines without confirming municipal outdoor sound cutoffs risks abrupt DJ shutoffs or hefty venue fines. Build curfew times straight into vendor performance contracts.
- Packing event timelines continuously without reserving hot meal breaks for photographers, DJs, and coordinators degrades energy during key evening moments. Include vendor headcounts and explicit meal slots in catering orders.
- Asking the couple or close relatives to direct catering arrivals, vendor tips, and mic cues pulls hosts away from guests and triggers missed cues during key moments. Assign a single non-host day-of coordinator holding the master vendor sheet, floor plan, and contingency rain plan.
- Submitting total guest numbers to caterers without table-mapped dietary flags causes shortages and delayed plated service for guests with restrictions. Lock named allergy counts with the kitchen one week prior.
- Publish a staggered vendor load-in and parking schedule assigning exact arrival windows for catering, floral, audio, and photography teams. Simultaneous arrival at a single service entrance creates delays that push back the ceremony start.
- Booking private venue rental slots strictly for guest ceremony and dinner hours leaves caterers, florists, and audio crews scrambling with zero load-in or breakdown buffer and triggers steep overtime fees. Confirm dedicated pre-event setup and post-event strike hours in every vendor contract.
- Treating outdoor tent rentals as an optional last-minute add-on leaves hosts empty-handed when storms strike during peak season; reserve refundable rain-plan tents or indoor backup halls during initial venue booking.
- Track every deposit, balance milestone, gratuity envelope, and signed vendor receipt inside one shared ledger rather than loose chat threads. Unlogged cash handoffs create day-of billing disputes with exhausted coordinators.
- Booking photography, catering, or venue rentals without explicitly confirming overtime hourly rates and breakdown buffer times triggers steep surprise invoices when speeches run long; lock written overtime clauses and pad teardown windows by one hour.

- When final RSVPs plus vendors and infants push headcount over the posted fire-marshal occupancy limit, the venue can legally halt entry or shut down the reception. Cap the invitation list below maximum seated occupancy minus total working staff and verify exit aisle widths before locking floorplans.
- When an outdoor ceremony site shares access lanes or timing with catering refrigeration trucks and kitchen setup, vehicle beepers and generators overpower vows and block guest arrivals. Separate service access paths physically or finish loud load-ins sixty minutes before seating.
- Catering contracts often add a default 20 percent administrative service fee that guests and hosts mistake for staff gratuity, causing accidental double-tipping or underpaid servers. Require written confirmation stating whether the service charge goes to staff wages.
- Multi-story venues frequently restrict large floral arches, audio rigs, and rental tables to a single freight elevator with strict weight or door-height limits, stalling setup. Confirm exact elevator door dimensions, payload caps, and exclusive booking windows with venue operations before finalizing decor orders.
- Running beverage service right up to the venue curfew encourages guests to rush the bar in the final minutes and delays safe departure and teardown. Schedule a formal last-call cutoff at least thirty minutes before exit and shift staff toward water service and coat-check flow during closeout.
- Accepting a default tent installation on lawns or paved venues without verifying ballast ratings, staking permissions, and high-wind evacuation triggers exposes guests to sudden canopy failure during storms. Require a written anchoring specification and clear severe-weather evacuation trigger from the rental vendor before event day.
- Applying guest cancellations or additions directly to the seating chart after the catering lock date without a versioned change log leaves venue staff plating empty seats or missing newly added tables. Freeze the final count before cutoff and route late swaps through a single dated addendum.
- Assuming private estate or rural event venues share urban late-night curfews triggers unexpected police visits or abrupt music shutdowns when local ordinances enforce earlier decibel limits. Confirm the exact municipal sound-cutoff time and decibel ceiling in writing and shift headline speeches and music earlier to finish safely inside the window.
- Connecting catering warmers, espresso machines, and audio amplifiers to one 15-amp or 20-amp venue circuit exceeds peak load limits during peak service, tripping power mid-reception. Collect written wattage draws from every vendor ahead of time and assign separate labeled circuits with dedicated extension runs.
- When an outdoor reception books a late-night band or audio rig based only on venue closing time rather than local ordinance decibel cutoffs, enforcement can shut down sound mid-event and forfeit entertainment deposits. Verify written municipal permit limits and schedule high-volume music to taper before the legal curfew.
- Late audio tuning collides with early guest seating and spoils the entrance atmosphere. Set a hard sound-check cutoff forty-five minutes before doors open with a pre-tested background playlist fallback.
- Assuming a default 20 percent venue service charge covers staff tips causes accidental double-tipping or under-tipping when the contract allocates it to overhead. Request an itemized written statement showing whether service charges go to wages or house revenue before finalizing budgets.
- Plugging multiple high-wattage catering warmers, espresso carts, and lighting rigs into one shared circuit trips the breaker at peak dinner service. Map continuous amperage draw per outlet against 80 percent of rated circuit capacity and assign dedicated circuits for heating loads.
