---
id: operations-and-logistics/supply-and-delivery/field-service-and-dispatch
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [field-service, dispatch, routing, technician, sla]
file_types: ["*.json", "*dispatch*", "*route*", "*schedule*"]
---
# Domain Playbook: Field Service and Dispatch

*Covers: Technician dispatch, territory routing, van-stock parts kits, arrival windows, first-time fix rate (FTFR), and field safety.*

## Map
- **Intake Triage & Pre-Visit Diagnostics:** Verify dispatch collects photos, serial/model numbers, error codes, and site-access notes (gate codes, parking, ladder height) *before* rolling a truck.
- **Territory, Travel & Window Buffer:** Check route clustering, traffic multipliers, and realistic on-site duration vs. promised customer arrival windows.
- **Truck-Stock & Parts Kit Alignment:** Confirm vehicle inventory matches scheduled job types so common consumables and high-failure spares don't require a second visit.
- **Skill Certification & Safety Matching:** Verify dispatch routes specialized/hazardous jobs (high-voltage, roof, medical, confined space) only to certified techs with required PPE/two-person rules.
- **Offline Mobile Sync & Closeout Proof:** Ensure field app works in basements/rural dead zones and enforces required closeout photos, customer sign-off, and parts-used logging.

## Simulate
- **Effective Wrench-Time Capacity Math:** Compute `Net Daily Job Hours = Shift (8h) - Morning Load (0.5h) - Drive_Time (2.0h) - Admin/Lunch (1.0h) = 4.5h`. Flag any dispatch schedule booking `7+` billable job hours per tech in an 8-hour day (guarantees late arrivals and skipped safety checks).
- **First-Time Fix Rate (FTFR) Cascade Check:** Trace what happens when a job requires a $30 return-visit part: calculate `Cost of Second Truck Roll` (extra drive time + fuel + lost billable slot + rescheduled customer churn) vs. carrying a targeted van-stock kit.
- **Emergency P1 Preemption Drill:** Inject an urgent P1 outage at 11:15 AM: trace which lower-priority afternoon jobs reshuffle, how automated customer delay SMS notifications fire, and how dispatch avoids leaving a tech overtime-stranded 90 miles from depot.
- **Zero-Signal Basement / Rural Test:** Walk a technician closing a job inside a concrete mechanical room with no LTE: verify local caching of work order, asset history, and checklist photos without losing sign-off data.
- **Access & No-Show Recovery:** Simulate customer not home or missing freight-elevator key on arrival: verify 15-minute wait rule, timestamped photo proof, automated reschedule link, and rapid backfill from nearby waitlist.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Blind truck roll | Tech dispatched with "unit broken" and no model/serial | Arrives without right part or ladder; guaranteed repeat truck roll |
| Zero drive-time / parking buffer | 1-hour appointments booked back-to-back across metro | Job 1 runs 20 min late + 35 min traffic -> whole afternoon cascades 2 hrs behind |
| Unverified site access constraints | Requires roof key, security badge, or 24-ft ladder | Tech drives 45 min, turned away at security desk, zero productive work |
| Online-only mobile dispatch app | App hangs on save in basement or rural zone | Tech loses 45 min of notes/photos or skips logging parts used |
| Unbounded P1 dispatch chaos | Dispatcher pulls closest tech off mid-repair job | Both original customer and P1 site suffer delays; tools left disassembled |
| Van stock drift | Techs grab spare parts without scanning out | System shows part in van; tech arrives on site to empty bin |
| No-show dead air | Tech sits outside locked gate for 45 minutes unguided | Daily route capacity drops 15% with zero backfill or fee documentation |

## Edge Cases
- **Language / accessibility barrier at door:** Deaf or non-native-speaking customer misses phone call; requires pre-flagged SMS/text arrival alert instead of voice-only call.
- **Two-person safety lift / confined space:** Heavy compressor or roof install booked for a solo technician violates OSHA/safety rules on arrival.
- **Hazmat / old-unit disposal rule:** Local regulation bans dumping replaced refrigerants, batteries, or e-waste in standard dumpsters without manifest.
- **Shift-end overtime / DOT hours cap:** Late job pushes commercial driver past legal driving-hours limit 60 miles from home base.
- **Customer scope creep on site:** Customer asks tech to "also check two other broken units"; lacks clear quote/change-order vs. schedule-protection rule.

## Personas
- **Overbooked Field Tech:** Starts at 07:30, battles city traffic and tight mechanical rooms; exposes unrealistic drive buffers and missing parts pre-checks.
- **Stressed Dispatcher (14:00 Cascade):** Juggles 2 sick calls, 1 P1 emergency, and 3 delayed jobs; tests live rescheduling visibility and customer SMS triggers.
- **Commercial Site Manager:** Requires COI insurance cert, dock reservation, and 48-hour security clearance before granting building access.
- **Frustrated Homeowner / Resident:** Took half a day off work for a "08:00–12:00" window; tests proactive ETA texts and first-time fix readiness.
- **Inventory / Fleet Auditor:** Reconciles van-stock shrinkage and truck-roll cost; tests barcode part check-out and cycle counts.

## Line-Level & Implementation Checks
- **<= 70% Wrench-Time Scheduling:** Verify scheduled on-site job hours per tech `<= 0.70 * Shift_Hours` (e.g., `<= 5.6h` in an 8h shift) after morning load, drive time, and admin/lunch.
- **Pre-Dispatch Intake Packet:** Confirm every confirmed work order includes `model_serial`, `symptom_photo`, `site_access_notes` (gate/dock/COI), and `ladder_or_ppe`.
- **Certification & Two-Person Safety Match:** Verify high-voltage, roof, confined-space, or heavy-lift jobs assign only certified techs and `2` techs where OSHA/safety requires.
- **Van-Stock Kit Alignment:** Check scheduled job types against tech van-stock barcode inventory before morning departure.
- **Offline Closeout & No-Show Proof:** Confirm mobile field workflow caches work orders/photos offline and requires timestamped photo proof for 15-min no-show backfills.
- **Automated > 15m ETA Slip Alerts:** Verify dispatch rules trigger automated customer SMS (honoring deaf/accessibility text-only flags) whenever ETA slips `> 15 min`.

## Verification Commands
```bash
# Flag work orders or dispatch docs missing serial numbers, access notes, or TBD fields
rg -n "TBD|TODO" *dispatch* *route* *schedule* *.md *.csv 2>/dev/null || true

# Check daily dispatch CSV for overbooked tech shifts (> 5.6h wrench time) or missing site_access
python3 -c 'import csv,sys; from collections import defaultdict; r=list(csv.DictReader(open(sys.argv[1]))); hrs=defaultdict(float); [hrs.__setitem__(x["tech_id"], hrs[x["tech_id"]]+float(x["est_hours"])) for x in r]; print("Overbooked techs:", {k:v for k,v in hrs.items() if v>5.6})' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require a pre-dispatch intake packet (`model/serial`, `symptom photo`, `site access/parking/clearance check`) before confirming an appointment window to protect First-Time Fix Rate.
- Schedule at `<= 70%` gross shift hours for wrench time and trigger automated customer SMS updates whenever ETA slips `> 15 minutes`.
- **Field Dispatch Routes Ignoring Urban Loading-Zone Windows**: Generating delivery and technician routes purely from standard passenger-car travel times causes missed service windows whenever commercial curb restrictions or loading-dock appointments block access. Model dock hours, parking access, and realistic unload buffers directly inside dispatch schedules.
- **Field Service Dispatch Ignoring Technician Certification Match**: Assigning field technicians solely by shortest driving distance without matching equipment certifications or required truck-stock parts produces wasted repeat visits and breached SLA windows. Filter dispatch eligibility by skill certification and on-hand parts inventory before optimizing travel routes.
- **Field Dispatch Sending Technicians Without Pre-Kit Verification**: When field technicians are dispatched to remote sites without verifying replacement parts and specialty tools against the ticket BOM before departure, repeat truck rolls double costs; require a pre-dispatch kit scan.
- **Field Dispatch Without Pre-Trip Parts Verification**: Dispatching field technicians without verifying fault-matched spare parts on the service vehicle causes repeat truck rolls and SLA breaches. Enforce an automated pre-dispatch parts-kit check tied to the work-order diagnostic code.
- **Last Mile Geofence Exit False Trigger**: Require consecutive GPS location updates outside geofence boundary before marking delivery attempt as abandoned to prevent location jitter false exits.
- Confirm exact serial numbers, failure codes, and required replacement parts against van stock before dispatching field technicians. Sending crews without pre-verified parts forces costly repeat truck rolls and prolongs customer downtime.
- Packing technician site visits back-to-back using straight-line distance estimates ignores rush-hour traffic and parking delays, triggering missed customer appointment windows all afternoon. Compute routed drive times plus explicit service-overrun buffers between jobs.
- Dispatching repair crews without reviewing likely failure codes to stock matching seals, fuses, or sensors forces costly second truck rolls for minor swaps. Pre-kit common wear parts inside service vans based on symptom triage prior to leaving the depot.
- Capture exact building gate codes, loading-dock clearances, and on-site contact mobile numbers directly on dispatch work orders before rollout. Missing arrival instructions waste billable window time circling locked sites.
- Automating outdoor technician dispatches without lightning or wind thresholds pressures crews into unsafe site work. Define clear weather pause triggers and automated customer reschedule alerts.
- When work orders list only the street address of sprawling industrial parks or campuses, technicians burn appointment windows locating the right bay; require exact GPS pin, gate code, and floor note at booking.
- Dispatching service technicians to remote sites without confirming replacement part serial compatibility and van stock beforehand wastes truck rolls and delays repairs; enforce a pre-dispatch parts checklist tied to the asset model number.
- When dispatching technicians with only the single failed part, missing gaskets, fuses, or fasteners force a second site visit; standardize a companion consumables kit tied to each work-order type.
- Dispatching field technicians strictly by calendar availability without matching job symptoms against truck inventory causes repeat site visits. Verify required spare parts before confirming arrival windows.
- Assigning on-site repair appointments without verifying van inventory for likely replacement parts forces expensive repeat truck rolls and extended customer downtime. Couple dispatch scheduling with real-time parts reservation checks before confirming arrival windows.
- Assigning unconfirmed all-day arrival windows increases customer no-shows and forces expensive re-dispatch loops. Send automated SMS narrowing ETAs 30 to 60 minutes ahead of technician arrival.
- When high-value hardware drops off at front desks without recording a recipient name and timestamp, misplaced boxes trigger costly billing disputes; capture receiver name or signed digital receipt at handoff.
- When dispatch routing minimizes miles alone without site receiving hours, drivers arrive at locked loading docks and waste route capacity; encode hard access time windows into dispatch ordering rules.
- Require technicians to attach one clear before-and-after completion photo plus customer sign-off before closing field work orders. Text-only completion notes leave warranty disputes unresolved months later.
- Booking all-day open repair windows with zero automated en-route notifications leaves customers away when technicians knock, inflating costly missed-visit rates; send an automated SMS update thirty minutes prior to arrival.
- Sending crews to commercial sites without gate codes, parking clearance, or contact names wastes billed arrival time outside locked doors. Require verified site access details before dispatching jobs.
- When field technicians close repair orders with a bare checkbox only, later warranty claims or damage disputes lack objective evidence; require one clear post-work photo attached before ticket closure.

- Routing an afternoon emergency ticket without accounting for return drive time and maximum daily driving hours pushes technicians past legal fatigue limits and triggers costly after-hours overtime. Enforce a hard shift-cutoff buffer matching worst-case return travel before auto-assigning same-day field work.
- Batch inventory updates submitted at end of shift let dispatch assign jobs to trucks already missing parts. Require technicians to confirm consumed spares immediately upon job closeout before taking the next ticket.
- Promising an unbuffered two-hour dispatch window by default causes cascading SLA misses whenever the first morning repair runs over. Set arrival windows using historical p90 job duration plus travel buffer and auto-notify customers before the slot slips.
- Scheduling a final repair ticket near shift end without accounting for depot return travel breaches daily driver hours and forces incomplete jobs or overtime penalties. Reserve return-trip duration plus a buffer inside the maximum allowable shift window before auto-assigning.
- When field-service mobile apps require live connectivity to save completion notes or parts consumed, technicians working inside basements or rural dead zones silently lose ticket updates on signal drop; require offline-first local queueing with conflict-safe sync and visible pending-upload indicators.
