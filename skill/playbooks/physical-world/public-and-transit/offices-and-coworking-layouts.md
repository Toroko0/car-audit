---
id: physical-world/public-and-transit/offices-and-coworking-layouts
pillar: physical-world
subdomain: public-and-transit
tags: [office-layout, coworking, acoustics, conference-rooms, hybrid-work]
file_types: ["*.dwg", "*.dxf", "*.svg", "*office*", "*floorplan*"]
risk_domain: life-safety
---

# Domain Playbook: Offices & Coworking Layouts

*Covers: Quiet vs collaborative zoning, phone-booth density, conference-room AV and acoustics, circulation buffers, HVAC thermal microclimates, and hybrid hot-desking.*

## Map
- **Scope Boundary**: Workspace-layout audit only—never replaces a licensed architect, AHJ, or fire marshal for egress travel distances, sprinkler clearances, or ADA code signoff.
- **Acoustic Gradient Zones**: Quiet focus library -> individual/team desk banks -> phone booths -> collaboration lounges -> kitchen/cafe social hub (never place social hub next to quiet focus without doors).
- **Meeting & Call Infrastructure**: 1-person acoustic pods, 2–4 person huddle rooms, 6–12 person hybrid VC rooms, and shared printer/supply alcoves.
- **Circulation & Desk Spacing**: Primary aisles (`>= 120–150 cm`), chair-to-chair back-to-back row clearance (`>= 150 cm`), and locker/coat landing zones at entry.
- **Power, Data & AV Grid**: Floor boxes/ceiling drops (`<= 3 m` cord run), redundant Wi-Fi AP density (`1 AP per 20–30 concurrent users`), and room booking tablets outside doors.
- **Thermal & Air Quality Envelope**: CO2 target (`< 800–1000 ppm` in enclosed conference rooms), thermostat sensor placement, and window solar-glare shading.

## Simulate
1. **Hybrid-Era Phone Booth Ratio Math**:
   - In open-plan/coworking offices, if `30%` of on-site staff take video calls at peak (`10:00–12:00` and `14:00–16:00`), a `60`-person floor needs `~10–12` enclosed 1–2 person call booths/huddles (`~1 booth per 5–6 open desks`). With only `2` booths for `60` people, 15 workers take calls at open desks, destroying focus across the entire floor.
2. **Conference Room CO2 & Acoustic Reverberation Test**:
   - A sealed `18 m²` (`~48 m³`) 8-person glass conference room without dedicated fresh-air supply climbs past `1,500–2,000 ppm` CO2 within `35 min`, causing cognitive fatigue. Verify mechanical supply + transfer grille (with acoustic duct liner so speech doesn't leak out).
   - Glass wall + bare drywall = severe slap echo on Zoom/Teams mics; verify `>= 25%` wall/ceiling NRC `0.80` acoustic paneling inside every VC room.
3. **Desk-Row Chair Clash & Sightline Privacy Check**:
   - Measure back-to-back desk spacing: `< 135 cm` causes chairs to bump when two people push back; target `>= 150 cm` (`60 in`) clear desk-edge to desk-edge. Check monitor angles relative to main circulation corridor so HR/financial/code screens aren't broadcast to every passerby.
4. **Peak Tuesday-Thursday Surge vs Monday/Friday Empty**:
   - Model `85%` midweek occupancy vs `30%` Friday: check locker/coat rack capacity, microwave/fridge/coffee queue at 12:15, and HVAC zone setback when wings sit empty.

## Line-Level & Implementation Checks
- **Phone-Booth Ratio & Acoustic Separation**: Verify `Open_Desks / Enclosed_Booths <= 6` and confirm confidential/focus room partitions extend slab-to-slab above suspended ceiling tiles (`ACT` plenum bleed check).
- **Clearance & Chair-Clash Dimensions**: Check primary aisles (`>= 120–150 cm`) and back-to-back desk-edge spacing (`>= 150 cm`); flag `<135 cm` chair-bump rows.
- **VC Room Ventilation & NRC Spec**: Confirm enclosed conference rooms specify fresh-air supply (`<1,000 ppm` CO2 target) and `>= 25%` NRC `0.80` acoustic absorption.
- **Power/Wi-Fi & Sun-Glare Zoning**: Verify `<= 3 m` cord reach to floor/table power (zero aisle cords), `1 AP / 25 users`, and separate thermostat zones for perimeter glass vs. core rooms.

## Verification Commands
```bash
# Check office floorplan/layout specs for unresolved placeholders or missing acoustic/clearance notes
rg -n "(TBD|TODO|PLACEHOLDER)" *layout* *office* *floorplan* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Open-plan kitchen opening straight onto desks** | Trendy café island beside engineering bays | Espresso grinder (`85 dBA`), microwave beeps, and lunch chatter obliterate deep focus |
| **<1 phone booth per 10 open desks** | Hybrid staff taking back-to-back calls | Everyone talks from open rows; acoustic noise floor escalates into continuous office din |
| **Unsealed glass meeting rooms with door undercut** | Trendy frameless glass partitions | Confidential 1-on-1s and salary reviews are clearly audible to adjacent desks |
| **Printer / trash hub tucked behind corner desk** | Copier placed 1 m from worker's shoulder | Constant foot traffic, warm toner ozone, and mechanical clatter disrupt nearest worker |
| **Conference camera facing glass wall/window** | Table parallel to bright exterior curtain wall | Backlit silhouettes on video calls and external passersby distracting remote attendees |
| **Single thermostat controlling sun + core zones** | Perimeter glass vs interior conference room | Window seats roast at 27°C while interior rooms freeze at 18°C under cold AC blast |
| **Missing coat/bag lockers near hot-desks** | Workers drape wet coats on chairs | Aisles narrow with backpacks and tripping cords; clean-desk policy fails |

## Edge Cases
- **Acoustic Ceiling Plenum Bleed**: Drywall partitions that stop at a dropped acoustic ceiling tile (`ACT`) allow speech to travel straight over the wall through the shared ceiling plenum; require slab-to-slab walls or plenum acoustic barriers for HR/executive/focus rooms.
- **Neurodivergent / Sensory Overload**: Flickering fluorescent ballasts, high-traffic open sightlines behind backs, and harsh `5000K` glare trigger exhaustion; include a quiet low-stimulus zone (`dimmable 3500K, backs to solid wall`).
- **Power Strip Daisy-Chaining Across Walkways**: Hot-desk tables without floor grommets lead to diagonal laptop chargers across aisles; specify integrated table power rails or ceiling umbilical drops.
- **After-Hours / Weekend Coworking HVAC Lockout**: Base-building HVAC shuts off at 18:00; verify override switch or dedicated mini-split for late/weekend rooms.

## Personas
- **Deep-Focus Individual Contributor**: Needs `100%` quiet zone, back-to-wall or shielded sightline, zero behind-chair traffic, and dual-monitor dock compatibility.
- **Hybrid Team Lead (4–6 Calls/Day)**: Needs instant-book 1-person ventilated acoustic pods (`< 30 s` walk) and reliable VC rooms where HDMI/USB-C works in one plug.
- **Facilities / Community Manager**: Needs modular furniture on lockable wheels for `15-min` town-hall resets, clear badge-access separation for guests vs member zones, and durable wipeable surfaces.
- **Visiting Client / Accessibility Guest**: Needs unmistakable reception wayfinding from elevator, step-free conference seating, and guest Wi-Fi QR visible inside meeting rooms.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always extend quiet/confidential meeting-room partitions full-height above suspended ceiling tiles (or install plenum sound barriers), because speech leaks right over 2.7 m drop-ceiling walls.
- **Coworking Spaces Undersizing Power Outlets at Hot Desks**: Providing only a single wall outlet per table cluster in shared offices forces members to drape extension cords across walkways, creating trip hazards and seating conflicts. Supply integrated tabletop power and USB-C charging ports at every seat with concealed under-desk cable trays.
- **Open-Office Layouts Placing Quiet Desks Beside Acoustic Leaks**: Positioning deep-focus workstations directly adjacent to glass-walled phone booths, coffee machines, or high-traffic corridors destroys speech privacy and increases fatigue. Separate noisy collaboration zones from quiet bays with buffer storage, acoustic ceiling absorption, and sound masking.
- **Open Plan Coworking Space Acoustic Isolation Failure**: Designing open-plan coworking spaces without dedicated phone booths or acoustic baffling leads to extreme ambient noise distractions. Install phone booths and NRC-rated sound absorption panels near active work zones.
- **Open-Plan Offices Lacking Enclosed Call Booths**: Designing an open-plan office or coworking floor without enclosed acoustic phone booths forces video calls into shared desk zones and destroys deep-focus work. Provision at least one sound-isolated booth for every 8 to 10 open seats.
- **Open Office Layout Omitting Enclosed Call Booths**: When an open-plan office or coworking space seats focused workers together without enclosed acoustic phone booths, hybrid video calls disrupt the entire floor; provide at least one sound-isolated booth per 8 to 10 desks.
- **HVAC Occupancy Sensor Deadband**: Implement minimum presence duration delays before switching HVAC systems to unoccupied eco mode during brief occupant absences.
- Installing sealed acoustic phone pods without quiet baffled supply-and-exhaust ventilation builds CO2 and interior heat within twenty minutes of a video call. Specify continuous low-sone airflow with acoustic duct baffles so privacy and comfort hold together.
- Letting laptop power bricks dangle across open walkways to reach floor outlets causes repeated tripping incidents and torn charging ports during busy work hours. Install recessed tabletop power grommets with under-desk cable trays across every shared desk island.
- Operating shared hot-desking floors without lockers and end-of-day reset norms turns prime seats into permanently claimed clutter zones. Provide personal day lockers and clear desk wipe-down stations.
- Designing open offices without dedicated sound-isolated call pods forces hybrid workers to take meetings at focus desks and drives noise fatigue. Separate quiet zones from collaborative zones and size phone booths to headcount.
- Enclosing small glass conference rooms without dedicated fresh-air exchange causes carbon dioxide to climb quickly during long sessions, dulling focus. Add ventilation airflow or open doors between bookings.
- Placing dense rows of hot desks with zero enclosed acoustic call booths forces video meetings directly into focus zones and degrades concentration for the entire floor. Separate loud collaborative areas from silent work zones using acoustic dividers and dedicated single-person call pods.
- Separate acoustic focus zones from collaborative call zones and provide enclosed phone booths at a ratio of at least one booth per eight to ten open desks. Unbuffered open plans trigger constant speech distraction and headphone fatigue.
- Installing soundproof call booths without quiet active exhaust ventilation causes rapid heat and CO2 buildup that makes thirty-minute calls uncomfortable; require low-sone continuous air exchange and clear occupancy indicators.
- Buffer quiet library-style desks away from kitchen coffee machines, printer alcoves, and restroom corridors with acoustic partitions or storage walls. Constant foot-traffic movement breaks sustained visual focus even without loud speech.
- Placing open focus desks directly adjacent to espresso machines, break tables, and dishwashers causes continuous distraction that lowers deep-work output; separate noisy social hubs from quiet work zones behind closed hallways or acoustic doors.
- Placing rows of monitors along unshaded afternoon-sun facades forces workers to squint through severe glare and overheating. Install adjustable solar roller shades and orient screens perpendicular to glass.
- Placing dense rows of open desks without enclosed small phone booths or sound-absorbing partitions forces video calls right beside deep-work seats, degrading concentration across the floor. Allocate enclosed call pods proportional to headcount separated from quiet zones.
- Measuring aisle widths only to the edge of empty desks ignores occupied chair pullback zones, narrowing primary evacuation and accessible routes below required clearance when teams sit down. Measure minimum clear corridor width from the outer edge of fully occupied seating positions and mark floor clearance zones explicitly.
- Deploying movable desks and lounge seating without fixed floor-clearance boundaries allows shared workspaces to narrow emergency exit routes silently. Mark minimum egress path widths with permanent floor geometry and prohibit storage inside exit corridors.
- Without an automatic check-in release window, abandoned reservations leave conference rooms and hot desks appearing full while sitting physically empty. Enforce a 15-minute check-in grace period that automatically cancels unclaimed bookings and returns space to the live pool.
- Placing movable planters, hot-desk benches, or storage carts along primary circulation aisles can drop clear width below emergency egress thresholds once occupant load grows. Maintain unobstructed corridor widths sized for full design occupancy with fixed floor markings and furniture stops.
- When coworking layouts leave a single default thermostat governing both sunlit perimeter desks and windowless interior zones, occupants experience sharp overheating and overcooling simultaneously. Split HVAC control zones by solar exposure and occupancy load during mechanical design.
- When a coworking office reassigns tenants or closes a private suite without revoking previous keycards and locker codes on the turnover date, former occupants retain physical access to shared equipment rooms. Tie suite turnover checklists to immediate credential revocation and verify lock logs before issuing new badges.
- Placing dual-monitor benches parallel to floor-to-ceiling windows creates severe afternoon screen glare. Orient desk rows perpendicular to exterior glazing and fit adjustable sheer blinds before assigning seats.
- Scheduling all-hands events in conference zones sized for baseline seating pushes indoor carbon dioxide sharply upward and degrades afternoon focus. Limit peak meeting occupancy to posted HVAC design capacity and schedule flush intervals between back-to-back sessions.
