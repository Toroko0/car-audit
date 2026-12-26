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
|Anti-Pattern|Symptom / Trigger|Failure Mode|
|:---|:---|:---|
|**Open-plan kitchen opening straight onto desks**|Trendy café island beside engineering bays|Espresso grinder (`85 dBA`), microwave beeps, and lunch chatter obliterate deep focus|
|**<1 phone booth per 10 open desks**|Hybrid staff taking back-to-back calls|Everyone talks from open rows; acoustic noise floor escalates into continuous office din|
|**Unsealed glass meeting rooms with door undercut**|Trendy frameless glass partitions|Confidential 1-on-1s and salary reviews are clearly audible to adjacent desks|
|**Printer / trash hub tucked behind corner desk**|Copier placed 1 m from worker's shoulder|Constant foot traffic, warm toner ozone, and mechanical clatter disrupt nearest worker|
|**Conference camera facing glass wall/window**|Table parallel to bright exterior curtain wall|Backlit silhouettes on video calls and external passersby distracting remote attendees|
|**Single thermostat controlling sun + core zones**|Perimeter glass vs interior conference room|Window seats roast at 27°C while interior rooms freeze at 18°C under cold AC blast|
|**Missing coat/bag lockers near hot-desks**|Workers drape wet coats on chairs|Aisles narrow with backpacks and tripping cords; clean-desk policy fails|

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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Designing open offices without dedicated sound-isolated call pods forces hybrid workers to take meetings at focus desks and drives noise fatigue. Separate quiet zones from collaborative zones and size phone booths to headcount.
- Placing rows of monitors along unshaded afternoon-sun facades forces workers to squint through severe glare and overheating. Install adjustable solar roller shades and orient screens perpendicular to glass.
- Without an automatic check-in release window, abandoned reservations leave conference rooms and hot desks appearing full while sitting physically empty. Enforce a 15-minute check-in grace period that automatically cancels unclaimed bookings and returns space to the live pool.
- Buffer quiet library-style desks away from kitchen coffee machines, printer alcoves, and restroom corridors with acoustic partitions or storage walls. Constant foot-traffic movement breaks sustained visual focus even without loud speech.
