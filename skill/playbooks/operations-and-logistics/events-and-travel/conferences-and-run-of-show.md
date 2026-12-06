---
id: operations-and-logistics/events-and-travel/conferences-and-run-of-show
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [conferences, run-of-show, venue, av, logistics]
---
# Domain Playbook: Conferences and Run of Show

*Covers: Multi-track conferences, venue logistics, minute-by-minute run of show (ROS), registration throughput, AV checks, and contingency plans.*

## Map
- **Minute-by-Minute Run of Show (ROS):** Verify one master timeline tracks doors, stage transitions, mic swaps, catering drops, and teardown with named owners per cue.
- **Physical Flow & Bottlenecks:** Trace arrive -> badge pickup -> coat check -> main hall -> restrooms -> catering -> exit for cross-traffic collisions and choke points.
- **AV & Speaker Tech Chain:** Confirm adapter inventory (HDMI/USB-C), local backup slide copies, confidence monitors, clicker batteries, and live tech-rehearsal slots.
- **Signage & Wayfinding:** Check decision points (street entrance, elevator bank, split corridors, restrooms) for clear sightlines at standing crowd density.
- **Safety, Egress & Weather Contingencies:** Verify room fire-code capacities, medical/security contacts, and outdoor-to-indoor rain/heat pivot triggers.

## Simulate
- **Registration Queue Math:** Compute `Check-In Throughput = Desks * (60 / Avg_Checkin_Sec * 60)` vs. `Peak Arrival Rate` (typically 60% of attendees arrive in the 25 minutes before keynote). Example: 600 guests * 0.60 / 25 min = 14.4 guests/min; at 45 sec/guest, 1 desk handles 1.33/min -> need `>= 11` check-in stations or pre-badging to avoid a 45-minute lobby spill.
- **Room Turnover & Bathroom Queue Test:** Walk a 15-minute break between 500-person sessions: verify elevator/stair transit + restroom capacity + coffee line throughput + mic swap fit inside 15 minutes (usually requires `20–30 min` buffer).
- **30% Slip & No-Show Speaker Drill:** Assume keynote flight is delayed or Track 2 speaker no-shows at `T-30m`: verify backup panel/lightning slot, MC fill script, and live schedule-board update path.
- **AV Failure Injection:** Simulate main projector HDMI failure or wireless mic interference at `T-5m`: verify wired handheld backup mic, pre-loaded local deck on house laptop, and dedicated AV tech cue comms (headset/walkie channel, not crowded Wi-Fi).
- **Mid-Flight Stage Manager Swap:** Hand the ROS binder to a backup stage manager at 11:30 AM; verify every cue includes exact room name, speaker phone number, and file name.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Zero transition buffers | Back-to-back sessions at 10:00–10:45 and 10:45–11:30 | First talk runs 7 min over; every subsequent speaker loses setup and Q&A |
| Single check-in table | All 400 guests arrive 15 min before opening keynote | Street-long queue delays opening remarks by 35 minutes |
| Cloud-only speaker decks | Slides live on presenter's personal Figma/Google link | Venue Wi-Fi saturates when 500 phones connect; presentation freezes |
| Missing wayfinding signage | Venue staff verbally direct guests at lobby | Crowd stalls at elevator banks and misses breakout room starts |
| Undifferentiated catering line | One double-sided buffet for 300 guests during 45-min lunch | Last 100 guests still in food line when afternoon sessions start |
| Wi-Fi-dependent crew comms | Ops team coordinates purely via Slack/WhatsApp | Congested cell/venue network cuts crew comms during peak emergencies |
| Unverified venue power/load | Sponsor booths and AV share one 15A wall circuit | Breaker trips mid-keynote, killing stage audio and streaming encoder |

## Edge Cases
- **Dietary & allergen mislabeling:** Gluten-free/nut-free meals placed adjacent to shared tongs or missing clear ingredient cards, creating medical liability.
- **Accessible seating & stage ramp omission:** Keynote speaker or attendee uses a wheelchair, but stage only has stairs and front-row aisles are blocked by camera tripods.
- **Fire-alarm or weather evacuation:** Mid-event evacuation scatters attendees without a muster-point announcement protocol or badge-scan re-entry plan.
- **Simultaneous VIP arrival + catering load-in:** Freight elevator locked by catering carts while keynote speaker waits in loading bay.
- **Time-zone / calendar invite drift:** Conference app publishes local time while calendar `.ics` exports UTC, causing early/late arrivals.

## Personas
- **First-Time Attendee (Late Arrival):** Steps off transit 5 minutes before Track B starts; tests street signage, rapid check-in, and room wayfinding.
- **Nervous Keynote Speaker:** Brings custom MacBook fonts, embedded video audio, and last-minute slide edits 10 minutes before going on stage.
- **Wheelchair / Low-Vision Attendee:** Tests step-free routes, reserved sightlines, captioning/ASL visibility, and accessible restroom proximity.
- **Catering & Venue Lead:** Manages load-in windows, power drops, and union/venue cutoffs; exposes hidden overtime fees and freight bottlenecks.
- **Backup Stage Manager:** Takes over Track 2 mid-afternoon; tests clarity of the ROS sheet, mic-assignment labels, and emergency contacts.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Collect every speaker deck as a local PDF/PPTX fallback `>= 24 hours` pre-event and verify embedded video audio on the house playback machine before doors open.
- Enforce a `>= 15-minute` turnover buffer between mainstage sessions and deploy radio/walkie channels independent of venue Wi-Fi for all crew cues.
