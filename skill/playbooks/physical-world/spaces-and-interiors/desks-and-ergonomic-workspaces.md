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

