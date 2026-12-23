---
id: physical-world/spaces-and-interiors/desks-and-ergonomic-workspaces
pillar: physical-world
subdomain: spaces-and-interiors
tags: [ergonomics, desk-setup, monitor-height, cable-management, lighting]
file_types: ["*.svg", "*.dwg", "*.dxf", "*desk*", "*ergonomic*"]
---

# Domain Playbook: Desks & Ergonomic Workspaces

*Covers: Seated and sit-stand workstation geometry, monitor optics, task lighting and window glare, cable slack, acoustic spill, and branch-circuit electrical load.*

## Map
- **Posture & Geometry Stack**: Chair seat height (feet flat, 90–100° knee angle), lumbar support, desk/keyboard surface height (90–105° elbow angle, neutral wrist), and sit-stand range (typically 62–125 cm / 24.5–49 in).
- **Visual & Optical Plane**: Primary monitor distance (50–75 cm / 20–30 in, roughly arm's length), top bezel at or 0–5 cm below eye level, tilt 10–20° back, and secondary screen angle (<= 30° neck rotation).
- **Power & Signal Topology**: Wall outlet/UPS -> surge strip mounted under-desk -> umbilical slack loop -> peripherals; separate high-draw AC bricks from low-voltage audio/USB runs.
- **Light & Thermal Envelope**: Ambient room light (150–300 lux), desk task light (400–500 lux), window orientation (perpendicular to screen preferred), and PC/dock exhaust clearance.
- **Floor & Chair Travel Zone**: Casters/mat clearance behind desk edge, under-desk knee/thigh depth (>= 45 cm at knee, >= 60 cm at toe), and drawer/door swing interference.

## Simulate
1. **Anthropometric Fit Math**:
   - Seated elbow height = desk/tray height (`±2 cm`). If desk is fixed at 74 cm (29 in) and user's seated elbow height is 66 cm, verify either an adjustable keyboard tray (`-8 cm` drop) or footrest (`+8 cm` raise) is specified.
   - Monitor top-edge check: `eye_height_seated - monitor_top_height >= 0 cm` (and `<= 7 cm`). For dual 27-inch monitors, verify desk width `>= 140 cm` (55 in) or dual clamp arms with `>= 65 cm` desk depth so viewing distance stays `>= 55 cm`.
2. **Sit-Stand Cable & Clearance Walkthrough**:
   - Measure `travel_delta = max_standing_height - cable_anchor_height`. Every umbilical cable (AC main, DisplayPort/HDMI, Ethernet) needs `travel_delta + 20 cm` slack loop; shorter cables shear ports on first lift.
   - Walk the lift cycle: check upper wall shelves, window sills, and monitor-arm rear knuckle swing (`8–12 cm` behind desk edge) for pinch/collision against drywall.
3. **Branch-Circuit & Heat Budget**:
   - Sum continuous watts: workstation (`150–450 W`) + monitors (`40–120 W`) + dock/audio (`60 W`) + space heater (`1500 W`!). A standard 15A/120V circuit caps continuous load at `1440 W` (80% of 1800 W); adding a 1500 W heater trips the breaker.
4. **Diurnal Glare & Night-Mode Simulation**:
   - Trace 09:00, 14:00, and 21:00 light vectors. Screen facing east/west window suffers direct specular glare; screen in front of bright window creates >10:1 luminance contrast (eye strain). Verify bias lighting (`4000K`, `~10%` screen brightness) and blackout/sheer shade spec.

## Line-Level & Implementation Checks
- **Anthropometric & Monitor Tolerances**: Verify seated elbow-to-desk match (`±2 cm` or tray/footrest offset), monitor viewing distance (`50–75 cm`), top bezel (`0–7 cm` below eye level), and knee/toe depth (`>= 45 cm` / `>= 60 cm`).
- **Sit-Stand Umbilical & Rear Knuckle Slack**: Check cable slack (`>= max_standing_height - anchor + 20 cm`) and monitor-arm rear clearance (`>= 10–12 cm` from wall/sill).
- **Branch-Circuit Wattage Sum**: Sum continuous watts (`<= 1,440 W` on 15A/120V); flag 1,500 W space heaters plugged into workstation UPS or shared 15A strip.
- **Hollow-Core Clamp & Glare Orientation**: Confirm steel spreader plate (`>= 15 x 15 cm`) for particleboard/glass clamp arms and perpendicular window alignment.

## Verification Commands
```bash
# Check desk/ergonomic layout files for unresolved placeholders or 15A heater hazards
rg -n "(TBD|TODO|PLACEHOLDER|space heater)" *desk* *ergonomic* *layout* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Fixed 75 cm desk without tray** | Shorter user raises chair to align elbows | Feet dangle, cutting posterior thigh circulation; lower-back fatigue within 45 min |
| **Standing-desk umbilical tension** | Cables zip-tied tight at seated height | Lifting to standing yanks DisplayPort/AC plugs, snapping GPU ports or toppling lamps |
| **Window directly behind/facing screen** | High afternoon sun or bright sky | Specular washout or pupil constriction fatigue; user hunches forward to read text |
| **1500 W space heater on PC UPS/circuit** | Cold morning under-desk heating | Instant UPS overload alarm or tripped 15A branch breaker killing unsaved work |
| **Shallow <55 cm desk with large monitor** | 32-inch 4K screen on stock stand | Viewing distance drops below 45 cm; constant neck panning and myopia strain |
| **Armrest collision with desk front edge** | Chair cannot tuck close to keyboard | User reaches forward 15 cm, losing backrest contact and loading C7/lumbar discs |
| **Crossed/coiled power & audio runs** | Cheap AC bricks bundled with XLR/USB | 50/60 Hz ground-loop hum on mic/monitors and thermal buildup inside cable tray |

## Edge Cases
- **Ultra-wide or Stacked Vertical Monitors**: Neck extension >15° upward causes cervical strain; upper stacked monitor is valid only for glance telemetry, not primary reading.
- **Carpeted Floor Without Chair Mat**: Soft pile increases rolling resistance >3x, inducing micro-twisting in the lumbar spine every time the user shifts closer to the desk.
- **Desk Placed in Bedroom / Shared Living Room**: Keyboard switch noise (clicky switches >60 dBA) and dual-monitor glow (>200 nits) disrupt co-occupant sleep unless zoned or baffled.
- **Clamp-On Monitor Arm on Hollow-Core / Glass Desk**: Concentrated clamping torque crushes honeycomb particleboard or shatters tempered glass unless a steel reinforcement spreader plate (`>= 15×15 cm`) is included.
- **Zero-Clearance Cable Tray Under Sit-Stand Crossbar**: Center support beam blocks clamp reach or knee swing; verify crossbar offset (`>= 12 cm` from front edge).

## Personas
- **Remote Software Engineer (8–10 hr/day)**: Needs sit-stand repeatability, dual-screen focal equality, zero wrist extension, and clean USB-C/thunderbolt single-cable dock switching.
- **Video Editor / Colorist**: Requires D65 (`6500K`) neutral bias light, high-CRI (`>= 95`) ambient control, blackout shades, and >250 W sustained workstation airflow clearance.
- **Petite / Tall Outlier User (<160 cm or >190 cm)**: Standard off-the-shelf 74 cm desks and fixed-cylinder chairs fail without low-range gas lifts, keyboard trays, or extended armrests.
- **Shared Hot-Desk / Partner Setup**: Needs tool-free 30-second chair/monitor height presets and numbered docking cables so neither user breaks the other's ergonomics.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Under-desk acoustic/CPU mounts attached to a standing desk frame reduce cable flex loops by 70% compared to floor-standing towers.
- **Ergonomic Desk Monitor Height Causing Cervical Flexion**: Placing primary laptop or external monitors flat on the desk surface forces downward neck flexion for hours and accelerates upper-back and shoulder strain. Raise the top third of the screen to seated eye level using a stand or arm and pair laptops with an external keyboard and mouse.
- **Ergonomic Desk Setup Missing Foot Support for Shorter Users**: Raising an office chair to match a fixed-height desk without providing a footrest leaves shorter seated users dangling their feet, compressing thigh circulation and tilting the pelvis forward. Adjust seat height so thighs stay supported, add a flat angled footrest when feet do not reach the floor, and keep elbows near ninety degrees.
- **Desk Setup Placing Monitor Facing Unshaded Window**: When a workstation places a monitor directly in front of or opposite an unshaded window, harsh glare and contrast strain eyes and cause neck hunching; orient screens perpendicular to windows with diffused blinds.
- **Sit Stand Desk Cable Length Height Extension Snag**: When setting up motorized sit-stand desk cable management, routing cables at seated desk height without accounting for full standing elevation causes cable tension unplugging or port damage; mandate cable slack testing at maximum standing height.
- **Ergonomic Desk Monitor Eye Line Height Tilt Strain**: Positioning computer monitor displays below eye level forces continuous neck flexion and spinal strain. Align top of monitor screen at or slightly below horizontal eye level.
- **Low Monitor Placement and Window Glare Strain**: Positioning a primary monitor below eye level or directly facing an unshaded window causes chronic neck flexion and squinting glare. Align the top bezel at seated eye level and orient the display perpendicular to natural light sources.
- Installing bare drywall or glass directly behind a desk microphone creates harsh flutter echo and hollow speech recordings during remote calls. Mount broadband acoustic panels or heavy bookshelves behind the speaker's line of bounce and add a soft desk rug underfoot.
- When chair armrests collide with the desk front edge, users sit perched forward without back support all day; lower adjustable armrests to clear the underside or remove overly tall fixed arms entirely.
- Buying ergonomic chairs with fixed tall armrests without measuring desk underside clearance prevents sliding close enough to type comfortably and encourages forward shoulder hunching; measure keyboard-tray and rail clearance before purchasing.
- Selecting office chairs with tall fixed armrests stops users from rolling close under low desk aprons, causing hunched shoulder posture. Confirm armrests adjust below desk underside height before purchase.
- When matching seat height to a tall fixed tabletop leaves feet dangling, underside thigh pressure restricts circulation and worsens posture; add a firm footrest beneath the desk so knees bend comfortably at roughly 90 degrees.
- Working at a fixed-height desk with a lowered chair forces elbows below desktop level and drives sustained trapezius tension and wrist extension pain. Adjust chair height so elbows rest level with keyboard home row and add a footrest if feet lift off the floor.
- Adjust chair height so elbows align naturally with the desk surface and add a firm footrest whenever feet dangle or heels lift off the floor. Unanchored legs restrict lower-limb circulation and encourage slouching forward during long sessions.
- When computer screens sit directly opposite unshaded bright windows, specular glare cuts contrast and triggers eye strain; orient the desk perpendicular to the window and pair it with diffused blinds.
- When the top edge of a primary display sits well above eye level, subtle upward chin tilt fatigues neck muscles across full workdays; position the top line of text slightly below straight-ahead eye level at comfortable arm's length.
- Placing primary laptop or desktop screens low on a flat desk forces sustained downward neck tilt during long workdays, compounding shoulder and upper-back fatigue. Raise the display with a stand or arm so the top edge aligns near seated eye level about an arm's length away.
- Orienting a display straight toward or directly in front of an unshaded window induces harsh backlighting or screen reflections that cause eye strain. Position monitors perpendicular to windows with adjustable blinds.
- When cable ties lock monitor and power leads rigidly at seated height, raising a sit-stand desk rips connectors or topples gear; leave measured slack loops and test full travel from minimum to maximum height before tidying.
- Orient computer monitors perpendicular to bright exterior windows rather than facing straight into sunlight or sitting directly in front of harsh backlighting. Perpendicular placement cuts eye strain and keeps video-call faces evenly lit.
- Positioning a glossy display directly opposite a bright window casts high-contrast reflections across text and forces eye strain and hunched forward posture. Orient desks perpendicular to daylight windows and add adjustable glare-filtering blinds or diffused task lighting.
- Facing computer monitors directly opposite unshaded exterior windows creates harsh specular screen glare and eye fatigue that drives users to squint and lean forward. Orient desks perpendicular to daylight windows and add adjustable blinds for afternoon peaks.
- Staring down at a flat laptop screen for hours places chronic forward-head flexion load on the cervical spine. Pair an elevated laptop stand or external monitor with a separate keyboard and mouse.
- Placing a desk directly facing or backing onto an uncovered window creates harsh contrast glare or screen reflections that cause eye strain; position displays perpendicular to windows and add adjustable glare shades.
- Position the top edge of primary monitors roughly at or slightly below seated eye level and about an arm's length away. Low laptop screens force sustained downward neck flexion that causes chronic upper-back strain.
- Tidying sit-stand desk cables tightly at seated elevation creates tension that rips HDMI and USB-C plugs sideways at full standing height. Measure and route cord loops at maximum standing desk extension first.

- Mount the primary monitor directly ahead at 20 to 40 inches viewing distance with the top line of the screen at or slightly below horizontal eye level (center 15 to 20 degrees downward); elevated or shallow setups force sustained neck extension and eye strain.
