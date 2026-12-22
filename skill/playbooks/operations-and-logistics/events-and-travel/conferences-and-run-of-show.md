---
id: operations-and-logistics/events-and-travel/conferences-and-run-of-show
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [conferences, run-of-show, venue, av, logistics]
file_types: ["*.xlsx", "*.ics", "*ros*", "*run-of-show*", "*schedule*"]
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

## Line-Level & Implementation Checks
- **Complete ROS Cue Fields:** Verify every row in the Run of Show has `start_time`, `end_time`, `room`, `owner`, `speaker_phone`, and `local_deck_file` (zero blank owners).
- **Session Turnover Buffer >= 15 min:** Check consecutive sessions in the same room for `>= 15 min` gap (`>= 20–30 min` for mainstage transitions).
- **Registration & Restroom Math:** Confirm `Checkin_Stations >= Peak_Arrivals_Per_Min / Desk_Rate` and `Restrooms >= 1 stall / 35–40 guests` for intermissions.
- **Schedule vs. `.ics` Timezone Parity:** Verify conference web/app schedule timestamps and `.ics` `TZID`/`VTIMEZONE` offsets match venue local time identically.
- **Independent Crew Comms:** Confirm ROS assigns dedicated radio/walkie channels per team (stage, registration, catering, medical) independent of venue Wi-Fi.
- **Circuit & Accessibility Check:** Verify AV/catering power drops sit on separate circuits (`<= 80%` load) and every stage/room lists step-free access and allergen labeling.

## Verification Commands
```bash
# Flag missing owners, rooms, or TBD items in Run of Show files
rg -n "TBD|TODO" *ros* *run-of-show* *schedule* *.md *.csv 2>/dev/null || true

# Verify ROS CSV has no blank owners and >= 15-minute gaps between same-room sessions
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[i+2 for i,x in enumerate(r) if not x.get("owner") or not x.get("room")]; print("ROS rows missing owner/room:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Collect every speaker deck as a local PDF/PPTX fallback `>= 24 hours` pre-event and verify embedded video audio on the house playback machine before doors open.
- Enforce a `>= 15-minute` turnover buffer between mainstage sessions and deploy radio/walkie channels independent of venue Wi-Fi for all crew cues.
- **Audio Ground Loop Mains Hum**: Connecting AV mixing consoles and power amplifiers across different phase legs without ground isolation transformers introduces a 60Hz mains hum over the PA speakers. Fix: Install inline 1:1 audio isolation transformers (ground lifts) on all balanced XLR lines running between separate power drops.
- **Conference Catering Missing Dietary Counts Before Lock Date**: Collecting attendee dietary restrictions on optional free-text registration forms without locking counts before the venue cutoff leaves vegan, gluten-free, or allergen-safe meals short during peak lunch rushes. Use standardized checkboxes, close changes before catering lock, and label allergen plates clearly.
- **Conference Dietary Cross-Contamination**: Serving 'Gluten-Free' or 'Nut-Free' meals on the same buffet line with shared serving utensils exposes attendees to severe cross-contamination. Fix: Require catering to provide individually boxed, sealed, and labeled meals for all attendees with severe medical dietary restrictions.
- **Conference Run-of-Show Missing Hard Time-Box Buffers**: Scheduling back-to-back conference sessions with zero changeover buffer allows one overrun speaker to cascade delays across every subsequent track, AV check, and catering window. Insert explicit changeover buffers, assign a stage manager with visible countdown cues, and define a hard-cut policy for Q&A.
- **Conference Speaker Slide Aspect Ratio Stage Crop**: When collecting presentation decks for live conference stage displays, mixing 4:3 and 16:9 aspect ratios without pre-event AV testing crops slide content or pillarboxes main stage projectors; mandate standardized 16:9 slide template submissions during speaker onboarding.
- **Conference Run-of-Show Missing Backup AV Dongles**: When a conference stage relies on a single presenter laptop or unbacked display adapter without pre-staged spares, a dead HDMI or USB-C dongle stalls the keynote; stage duplicate adapters and pre-load slide decks locally.
- **Zero Changeover Buffer in Conference Run-of-Show**: Scheduling back-to-back conference sessions with zero changeover buffer leaves no margin for display adapter failures or microphone swaps, cascading delays all day. Enforce a 10-minute changeover buffer and pre-stage slide decks.
- **Keynote Speakers Skipping Pre-Stage AV Tech Checks**: Allowing conference speakers to take the stage without a prior AV check risks broken embedded videos, missing fonts, and resolution mismatches. Require a 10-minute tech check at least one hour before each session.
- **RF Wireless Intermodulation Static**: Deploying more than 10 wireless microphones simultaneously without running intermodulation frequency coordination software results in intermodulation distortion and dropouts. Fix: Perform a live RF spectrum scan and calculate inter-modulation-free frequency groups using coordination software before assigning channels.
- **Single Phase Overload Tripping**: Plugging heavy LED wall power supplies and stage lighting rigs into a single phase leg of a 3-phase venue power distribution box causes severe current imbalance and trips the main breaker. Fix: Calculate total wattage per circuit and balance the electrical load evenly across all three phase legs (L1, L2, L3).
- Relying on a venue's default /24 subnet (254 IPs) for a public conference network causes silent connection drops when attendee device counts exceed the pool. Fix: Pre-negotiate a /21 or /20 DHCP scope with the venue IT and enforce short 1-hour lease times.
- Checking attendee names alphabetically off printed spreadsheets at a single welcome desk creates long opening-morning lines that delay keynotes. Use QR-code fast-scan lanes, pre-open pickup the evening before, and add floating staff for exception lookups.
- Schedule explicit five-to-ten-minute changeover buffers between conference sessions for mic swaps, adapter checks, and stage exits. Back-to-back zero-buffer agendas cascade minor delays into major afternoon schedule overruns.
- Use dynamic QR code check-in kiosks distributed across any open attendant lane instead of alphabetical A-to-M surname tables during event registration. Static letter lanes stall heavily on common initials while adjacent desks sit idle.
- Allowing speakers to present exclusively from personal laptops without pre-collected local backup files and tested podium adapters turns minor display-sync glitches into multi-minute dead air. Collect PDF and native backups onto a dedicated stage machine prior to the session block.
- Packing speaker slots back-to-back with zero changeover buffer guarantees that a single AV mic issue or Q&A overrun pushes every remaining session off schedule. Schedule explicit 10 to 15 minute transition buffers between talks and designate a floor stage manager with strict hard-stop cues.
- Using a single alphabetical check-in desk for morning arrival surges creates long hallway queues that delay opening keynotes; split QR self-scan kiosks across multiple lanes and offer evening-before early badge pickup.
- Routing peak morning conference check-in through one undifferentiated registration queue creates lobby gridlock right before opening remarks. Split QR express check-in lanes alphabetically and separate troubleshooting.
- Putting out event buffet trays without visible allergen icons forces attendees to guess ingredients and bottlenecks serving tables. Require printed allergen cards beside every dish prior to doors opening.
- Collecting attendee allergy and dietary disclosures during registration without forwarding clear station signage and plated counts to catering staff creates safety risks and wasted food lines during lunch breaks. Match ingredient labels explicitly to verified registration counts on event morning.
- Separate conversation-heavy sponsor booths and networking lounges acoustically from main stage PA stacks or loud catering kitchens. Acoustic bleed forces shouting and ruins demo conversations across nearby tables.
- When broadcasting live talks without real-time captioning, noisy venues and varied accents leave many attendees struggling to follow along; enable verified live captions on both stage screens and remote streams.
- When stage speakers present directly from cloud-hosted decks over venue Wi-Fi, audience device saturation stalls slides and demos; require an offline local file copy and embedded video on the show-caller machine.
- When consecutive talks share wireless microphones without scheduled battery swaps, transmitters die mid-session and ruin recordings; replace batteries at every scheduled break and stage a wired backup mic on the podium.
- Planning open-air talks or networking dinners without reserving an indoor backup room or waterproof tent leaves organizers scrambling under sudden rain or high winds. Lock a written weather-call deadline and pre-assigned indoor contingency room layout before ticket sales open.
- Omitting a pre-session adapter and audio line check on each presenter laptop causes stalled openings and missing embedded audio. Schedule a mandatory AV check before doors open for every block.
- Letting speakers track talk length only by glances at wall clocks causes cascading schedule slips across multi-track agendas; place a clear down-stage countdown monitor showing amber warnings at five minutes remaining.
- Ending one talk at the exact minute the next begins jams doorways and delays incoming slide checks across the entire track. Build explicit 10-to-15-minute reset gaps between sessions.
- When conference badge pickup funnels everyone through one table, 30-minute arrival waves stall opening sessions; split lanes alphabetically with QR scanning and open desks 45 minutes prior to doors.
- Collecting presenter slides minutes before stage time without enforcing a single aspect ratio and font-embedding policy causes clipped charts and broken typography on venue projectors; collect and run a stage tech-check on all decks one day prior.
- Expecting stage speakers to track talk pacing from tiny wristwatches causes cascading schedule slips across multi-track conferences. Place a clear floor-level countdown timer within speaker sightline.
- When stage speakers have no large front-facing countdown clock, Q&A overruns compress subsequent sessions and break transitions; mount a visible confidence timer and designate a show caller with clear wrap cues.
- Audit table-level electrical outlets and circuit load limits inside hands-on workshop rooms prior to event day, spacing power strips across separate breakers. Laptop-heavy rooms without power distribution trip breakers mid-exercise and leave half the audience offline.
- Asking invited community speakers to float expensive airfare with slow net-60 payouts strains personal budgets and damages event goodwill. Pre-book tickets directly or lock fast 14-day reimbursement SLAs.

