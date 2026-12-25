---
id: physical-world/public-and-transit/classrooms-and-training-rooms
pillar: physical-world
subdomain: public-and-transit
tags: [classroom, training-room, sightlines, acoustics, av-setup]
file_types: ["*.dwg", "*.dxf", "*.svg", "*classroom*", "*av*"]
risk_domain: life-safety
---

# Domain Playbook: Classrooms & Training Rooms

*Covers: Sightline viewing cones, speech intelligibility (RT60/STI), flexible table reset geometry, instructor AV/power drops, storage, and emergency egress.*

## Map
- **Scope Boundary**: Seating and AV layout audit only—never replaces the AHJ, fire marshal, or licensed architect for occupant-load limits, ADA clearances, or egress compliance.
- **Teaching Wall & Stage Zone**: Primary projection/whiteboard surface (`bottom >= 100–115 cm` above floor so front heads don't block), instructor podium/roaming path, and AV rack.
- **Learner Seating Field**: Row spacing, table depth (`>= 50–60 cm` for laptop + notebook), staggered sightlines, and wheelchair-accessible front/mid/rear spots.
- **Perimeter & Breakout Circulation**: Side/center aisles (`>= 90–110 cm`), coat/backpack drop zone, and wall whiteboard/pin-up space for team breakouts.
- **Power, Network & AV Distribution**: Floor/table power outlets (`1+ per seat` for tech workshops), backup HDMI/USB-C adapters, and mic/speaker dispersion.
- **Acoustic & Daylight Control**: Blackout/glare shades on projection walls, dimmable front-zone lights (independent of seating lights), and quiet HVAC (`<= 35 dBA`).

## Simulate
1. **4/6/8 Screen Readability & Viewing Cone Math**:
   - Furthest viewer distance `<= 6 × screen_height` for analytical slides/code (`<= 8 ×` for video only). Example: a `1.5 m` tall projection image is unreadable beyond `9 m` for spreadsheet/code training!
   - Bottom edge check: keep bottom of screen/whiteboard `>= 105–120 cm` off flat floors so seated heads in Row 1 (`~125 cm` eye/crown height) do not clip the bottom `20%` of slides for Row 4.
   - Horizontal viewing angle: keep every seat within `±45°` of screen center to avoid keystone distortion and severe color washout.
2. **Lecture-to-Workshop 5-Minute Reconfiguration Drill**:
   - Simulate switching `30` seats from theater/classroom rows to `5` group pods of `6`. Fixed heavy tables or floor power cords tether tables permanently; verify lockable-caster flip-top tables (`60 × 150 cm`) and ceiling/perimeter cord-free runtimes (`or perimeter charging bar`).
3. **Speech Intelligibility & Acoustic Noise Floor**:
   - Target `RT60 <= 0.5–0.6 s` and background HVAC/projector noise `<= 35–40 dBA`. In a `10 × 8 m` drywall room with hard tile floor, unamplified instructors drop `12–15 dB` by the back row while HVAC masks consonants (`k, t, s, p`), exhausting both speaker and ESL/hard-of-hearing learners.
4. **Tech-Bootcamp Power & Wi-Fi Surge Test**:
   - `30` laptops + phones pulling `65 W` each = `~1,950 W` (`16.3 A` at `120V`) + projector/AV (`400 W`). One 15A/20A room circuit trips instantly if all floor boxes share one breaker! Verify `>= 2` separate 20A circuits across seating zones and high-density Wi-Fi (`>= 2` APs or wired podium drop).

## Line-Level & Implementation Checks
- **Screen Height & Viewing Cone Math**: Verify `Max_Viewer_Distance <= 6 * Screen_Height`, `Screen_Bottom >= 105 cm`, and all seats fall within `±45°` horizontal viewing angle.
- **Circuit & Outlet Load Sum**: Sum `Seat_Count * 65 W + AV_W` against branch circuit ratings (`15A = 1440 W` continuous, `20A = 1920 W`); flag single-circuit laptop labs or diagonal aisle extension cords.
- **Acoustic & Lighting Zone Separation**: Confirm `RT60 <= 0.6 s`, HVAC `<= 35–40 dBA`, and independent front-row lighting switch/dimmer separate from learner seating.
- **Aisle & Egress Clearance**: Verify aisles `>= 90–110 cm` and `>= 2` outward-swinging exits when occupant load `>= 50`.

## Verification Commands
```bash
# Check classroom layout/AV specs for unresolved placeholders or single-circuit overload
rg -n "(TBD|TODO|PLACEHOLDER|15A)" *layout* *classroom* *av* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Single light switch dims or blinds whole room** | Front lights tied to seating zone | Turning off lights to see projector puts learners in dark sleep mode; leaving on washes out screen |
| **Screen bottom <80 cm off flat floor** | Low wall TV or pull-down screen | Back rows miss code/slide footers behind Row 1 heads and laptops |
| **Single 15A circuit for 25-seat laptop lab** | Extension strips daisy-chained down rows | Breaker trips mid-lab, plus diagonal power cords create severe trip hazards |
| **Wide shallow room (>12 m wide, 5 m deep)** | Conference room repurposed as classroom | Side seats sit outside 55° viewing angle and stare sideways for 6 hours |
| **Loud 48 dBA projector/HVAC directly over podium** | Budget ceiling fan-coil near teaching zone | Instructor strains voice into laryngitis by Day 2; rear rows miss 30% of words |
| **Zero backpack / coat landing area** | Bags dropped beside narrow chairs | Aisles clog completely during group breakouts and fire drills |
| **Missing physical whiteboard alongside projector** | Screen covers entire front wall | Instructor cannot sketch spontaneously without blanking slides |

## Edge Cases
- **Left-Handed & Large-Stature Learners**: Fixed tablet-arm right-hand chairs exclude left-handed note-takers and larger adults (`>110 kg`); specify freestanding rectangular tables + armless ergonomic chairs.
- **Hybrid / Remote Cohort Integration**: Room camera/mic must capture both instructor whiteboard AND participant questions; ceiling beamforming array or pass-around catchbox prevents "inaudible room question" syndrome.
- **Double-Door Egress Direction**: Rooms with `>= 50` occupant load require outward-swinging panic-hardware doors and `>= 2` separated exits (`>= 1/2` room diagonal apart).
- **Sunlight Beam Across Whiteboard**: Unshaded clerestory or side windows cast bright glare strips directly onto glossy whiteboards; specify matte porcelain boards + top-down blinds.

## Personas
- **Technical Workshop Instructor**: Needs reliable wired HDMI/USB-C + dual display confidence monitor, `>= 2` independent whiteboard panels beside the screen, and roaming wireless mic.
- **All-Day Bootcamp Learner (8 hr)**: Needs under-table legroom, reachable AC/USB power without crawling, `50+ cm` desk depth for laptop + notebook, and glare-free sightline.
- **Hard-of-Hearing / Assistive-Listening Learner**: Needs direct sightline to instructor's face (lip-reading illumination even when screen is active), `RT60 <= 0.5 s`, and hearing-loop/caption screen feed.
- **Event / Facilities Coordinator**: Needs flip-top nested tables on casters, wall stack-chair dolly clearance (`>= 95 cm` doorway), and labeled AV one-button reset.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always wire the front row of ceiling lights on an independent switch or dimmer from the student seating area so the projection screen stays crisp while learners still have 300+ lux desk illumination for notes.
- **Classroom Projection Screen Viewing Angle Distortion**: Arranging classroom seating at angles exceeding 45 degrees relative to primary projection screens causes severe visual distortion and eye strain. Keep all student seating within a 45-degree cone from screen centerline.
- **Training Room Layouts Blocking Sightlines With Floor Pillars**: Placing long rows of chairs in rooms with structural columns or low ceilings prevents rear participants from reading projected slides or viewing the presenter clearly. Map sightline cones from the outermost rear seats before finalizing capacity and add repeater displays where obstructions exist.
- Packing training-room desks to maximize raw headcount leaves narrow aisles below accessible turning radii and isolates wheelchair users exclusively in rear rows. Reserve integrated companion seating across front, middle, and rear zones with compliant clear turning space.
- Wiring overhead room lights on a single all-on switch forces instructors either to plunge note-taking attendees into darkness or wash out projected slides under harsh glare. Zone front screen lights separately from seating rows with preset dimming scenes for slides, workshops, and discussion.
- When hosting slide-heavy sessions around circular dining tables, half the room sits with backs turned toward the presenter; angle chairs in crescent arcs facing the focal wall during room setup.
- When training rooms combine bare concrete floors and hard glass walls with no soft panels, speech reverberation blurs instruction for rear-row listeners; add acoustic wall panels or ceiling baffles to shorten decay time.
- Provide accessible desk-height AC or USB-C charging ports at every seat row inside full-day training rooms. Wall-perimeter outlets force tangled floor cords that create tripping hazards and interrupt hands-on laptop labs.
- When scheduling full-day hands-on trainings with no table power access, attendee laptops die before lunch and stall exercises; confirm outlet density or stage safely taped extension strips ahead of arrival.
- Placing flat rows of long tables behind oversized instructor podiums or low screens prevents back-row learners from reading small slide text or lower code lines cleanly. Check rear-seat sightlines and verify minimum font sizes from the farthest chair prior to training sessions.
- When daytime workshops project pale slides in bright unshaded rooms, fine text becomes unreadable past the front row; test screen legibility at peak afternoon sun and install blackout shades or switch to a high-brightness display.
- When workshops skip passing a microphone for audience questions, remote listeners and rear rows lose half the discussion; keep a runner mic ready or require presenters to repeat every question concisely before answering.
- Positioning projection screens directly next to bright unshaded glass washes out text contrast for every learner seated past the front row. Equip training rooms with blackout roller shades and test slide legibility from the back corner under daytime sun before workshops begin.
- Arranging classroom tables strictly from floor area ignores pillars and low projection heights that obscure bottom slide lines from rear seats. Walk the furthest corner seats to confirm clear sightlines before sessions start.
- Size classroom displays or projection screens so the farthest seated viewer distance never exceeds roughly six times the image height for fine code or spreadsheets. Undersized TVs force rear-row learners to squint and disengage.
- Equipping full-day technical workshops with only perimeter wall outlets forces attendees to run daisy-chained power cords across walkways or lose laptop battery mid-lab. Provide table-integrated power strips or floor-box drops aligned with seating rows.
- Handing presenters wireless lapel mics without fresh spares at the podium turns routine battery depletion into an awkward session interruption. Stage tested fresh cells and a backup handheld mic on the lectern.
- Seating full-day laptop cohorts at center tables with no floor power boxes leaves attendees running dead batteries or stringing unsafe cords. Verify outlet-per-seat access before confirming room bookings.
- Setting up full-day technical workshops in banquet rooms equipped only with perimeter wall outlets creates hazardous floor cord runs and leaves center tables dead after lunch. Run taped cable ramps or tabletop power strips to every seating row and test total circuit load prior to check-in.
- Mounting conference-room screens too low behind seated rows hides bottom-line diagrams and captions from back-row learners; test sightlines from the farthest rear corner seated behind adults before locking furniture layout.
- Equip multipurpose training rooms with lightweight wheeled folding tables instead of heavy fixed rows so facilitators switch smoothly between lecture and small-group workshops. Rigid layouts eat transition time and block peer collaboration.
- Booking theater-style seating for hands-on laptop or workbook trainings leaves participants cramped without flat typing surfaces. Reserve classroom tables for any interactive session over sixty minutes.

- Sizing training-room airflow for floor area instead of peak seated headcount lets carbon dioxide spike rapidly during full-capacity afternoon blocks, eroding attendee alertness. Verify mechanical fresh-air exchange rates against maximum occupancy and schedule periodic hall refresh breaks.
- When room specifications omit acoustic absorption targets, hard floors and bare walls default to high reverberation that degrades speech intelligibility in back rows. Specify minimum sound-absorption targets for ceiling panels and wall baffles during room fit-out rather than after complaints.
- When consecutive instructors share a training room without a posted default reset state for input switching, microphone mute, and lighting scenes, the next session wastes start time debugging leftover settings. Add a one-button room reset checklist at the lectern and restore defaults during every turnover break.
- When instructors run extension cords from wall outlets across walkways for participant laptops, loose cables create trip hazards and disconnect active machines mid-session. Route power strictly along perimeter walls or install low-profile bevelled cable ramps across every footway crossing.
- Adding extra folding chairs for peak workshop attendance narrows perimeter aisles below mandatory exit clearance width and blocks wheelchair turning radius. Post maximum room capacity visibly and enforce hard registration cutoffs before setup day.
