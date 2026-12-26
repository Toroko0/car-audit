---
id: physical-world/spaces-and-interiors/studios-acoustics-and-lighting
pillar: physical-world
subdomain: spaces-and-interiors
tags: [acoustics, lighting, studio-design, soundproofing, color-temperature]
file_types: ["*.dwg", "*.dxf", "*.svg", "*studio*", "*acoustic*", "*lighting*"]
---

# Domain Playbook: Studios, Acoustics & Lighting

*Covers: Sound isolation vs internal acoustic treatment, reflection points, bass trapping, layered CRI/kelvin lighting, camera key/fill geometry, and thermal/ventilation noise.*

## Map
- **Isolation Envelope (Transmission Loss)**: Mass, decoupling, airtight door sweeps/seals, and HVAC duct silencing separating studio from street/adjacent rooms.
- **Internal Acoustic Treatment (RT60)**: Broadband absorbers (`>= 10 cm` mineral wool) at first-reflection points (left, right, ceiling cloud), rear diffuser/absorber, and corner bass traps.
- **Room Geometry & Listening/Mic Axis**: Symmetry across left/right walls, `38%` rule starting listening position, speaker-to-wall spacing, and mic polar-pattern null alignment.
- **Three-Point + Practical Lighting Stack**: Key light (softbox/diffuser 30–45° off axis), fill/bounce, rim/hair separation, practical background accents, and flicker-free dimming.
- **Thermal & Noise Floor**: PC/amp/LED driver heat dissipation (`W`), silent intake/exhaust fan curve (`<= 25 dBA` at 1 m), and blackout window control.

## Simulate
1. **Axial Mode & Reflection Geometry Check**:
   - Compute primary standing-wave frequency `f = 343 / (2 * L)`. Square or cubic rooms (`L ≈ W` or `L = 2*W`) stack room modes on identical frequencies, causing `+12 dB` bass boom and `-15 dB` nulls.
   - Mirror-trick walkthrough: from listening/mic seat, trace specular reflections off left wall, right wall, desk surface, and ceiling. Verify `>= 10 cm` porous absorber (with `5–10 cm` air gap) covers each mirror point—not `2.5 cm` egg-crate foam.
2. **Noise Floor & Isolation Budget**:
   - Measure ambient NC/dBA (`target <= 25–30 dBA` for voiceover/music). A single `1 mm` gap under a hollow-core door leaks `-15 dB` of isolation; verify solid-core door + perimeter compression seal + drop-down sweep BEFORE buying wall panels.
3. **Lighting Ratio, CRI & Shutter-Flicker Check**:
   - Match color temperatures across key/fill/ambient (`±200 K`, e.g., `5600K` daylight or `3200K` tungsten) and verify `CRI >= 95` (`TLCI >= 90` for video) to prevent green/magenta skin casts.
   - Verify PWM-free DC dimming at target camera shutter speed (`1/50` or `1/60 s`) so rolling bands never appear.
4. **Sealed-Room Thermal & CO2 Load**:
   - Sum room wattage: person (`100 W`) + workstation (`300 W`) + LED panels (`150 W`) + audio gear (`100 W`) = `650 W`. In an unventilated `12 m²` sealed vocal/edit room, temp rises `+4–6°C` and CO2 exceeds `1500 ppm` in 45 min; verify low-velocity baffled air exchange.

## Line-Level & Implementation Checks
- **Absorber Thickness & Reflection Coverage**: Verify first-reflection points (left, right, ceiling cloud) specify `>= 10 cm` mineral wool/fiberglass (`not 2.5 cm foam`) and symmetrical L/R speaker/desk placement.
- **Door-Seal & Mic-Null Alignment**: Confirm solid-core door + perimeter seal + drop sweep for isolation, and orient cardioid mic `180°` null lobe toward PC fan/window.
- **Kelvin, CRI & Flicker-Free Specs**: Check every light fixture line for matched color temperature (`±200 K`), `CRI >= 95` (`TLCI >= 90`), `30–45°` key offset (no glasses glare), and PWM-free dimming.
- **Sealed-Room Thermal & Air Exchange**: Sum `Person + Gear + Lights` watts and verify baffled silent ventilation (`<= 25 dBA`) to keep CO2 `<1,000 ppm`.

## Verification Commands
```bash
# Check studio/acoustic/lighting plans for unresolved placeholders or thin-foam anti-patterns
rg -n "(TBD|TODO|PLACEHOLDER|egg-crate|2\.5 cm foam)" *studio* *acoustic* *lighting* *.svg 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **2.5 cm acoustic foam glued to bare walls** | Thin open-cell foam marketed as studio kit | Kills only `>3 kHz` highs while leaving `100–600 Hz` boxy mud intact; room sounds dead yet boomy |
| **Conflating absorption with soundproofing** | Hanging panels to block neighbor/traffic noise | Porous foam absorbs reflections inside the room but lets `<500 Hz` bass/voices pass straight through walls |
| **Asymmetric speaker/desk placement** | Desk pushed into one corner by a window | Left channel hits hard glass while right opens into room; phantom center image shifts and bass imbalances |
| **Mixed-kelvin ceiling + key lighting** | `3000K` warm overhead bulb + `5600K` softbox | Split orange/blue color casts across face and backdrop that cannot be white-balanced in post |
| **Bare glass/hardwood behind mic** | Cardioid mic faces open room/window | Mic's sensitive front lobe captures room slapback; rear null faces quiet monitor instead of noisy PC |
| **Zero-ventilation sealed booth** | Gasketed closet with 300 W of gear | Sweat, thermal throttling, noisy PC fan ramp-up mid-take, and CO2 drowsiness after 25 min |
| **Hard overhead downlight on presenter** | Recessed ceiling cans directly above chair | Deep eye-socket shadows ("raccoon eyes") and specular scalp/glasses glare |

## Edge Cases
- **Eyeglass Specular Glare on Camera**: Key lights positioned `< 25°` off-axis reflect directly in lenses; raise light `30–45°` horizontally and `25–35°` vertically or switch to large book-light bounce.
- **Floor-to-Ceiling Glass Window Wall**: Heavy acoustic velvet drapes (`>= 500 gsm` pleated `2×` fullness) on a track solve both specular reflections and midday solar drift.
- **HVAC Register Rumble (<80 Hz)**: Rigid sheet-metal ducts transmit blower rumble straight into condenser mics; require flex-lined duct bends or automated fan-kill switch tied to "ON AIR" cue.
- **Rent-Safe Mounting**: Heavy mineral-wool frames (`6–10 kg` each) tear drywall without picture-rail cleats or freestanding wooden tripod/gobos.

## Personas
- **Podcaster / Voiceover Artist**: Prioritizes `<= 25 dBA` noise floor, mid-band vocal clarity (`RT60 ~0.25–0.35 s`), and zero desk-surface comb filtering.
- **YouTuber / Video Creator**: Needs repeatable 2-minute one-switch lighting preset, clean depth-of-field background separation, and zero glasses glare.
- **Mixing / Mastering Engineer**: Needs symmetrical room placement, heavy corner bass trapping (`>= 30 cm` deep), and flat frequency response across `50 Hz–16 kHz`.
- **Bedroom / Renter Musician**: Cannot modify drywall; needs freestanding gobos, heavy moving blankets/curtains, and portable door-gap draft stoppers.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Home Recording Studio Low-Frequency Room Node Distortion**: Operating home audio recording studios without corner bass traps allows low-frequency standing wave room nodes to distort bass monitoring accuracy. Install thick porous bass traps in room tri-corners.
- Pushing desk chairs flush against the rear wall forces key lights to stamp sharp distracting shadows behind the speaker. Pull seating forward to create depth separation and softer background falloff.
- **Acoustic Resonance Focal Point**: Designing circular or domed ceilings in public collaborative spaces focuses sound waves into a highly amplified acoustic 'hotspot' in the center of the room. Fix: Break up concave architectural geometry using sound-diffusing baffles or acoustic dampening panels to scatter reflected sound waves.
- Position matte monitors perpendicular to windows and avoid unshielded overhead fixtures directly behind the seating plane; opposing light sources cast specular glare across displays, forcing brightness higher and accelerating eye fatigue.
- Always orient a cardioid microphone so its 180° null lobe points directly at the loudest constant source (PC fans or window), not just away from the monitor.
