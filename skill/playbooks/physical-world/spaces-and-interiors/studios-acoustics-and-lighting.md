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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always orient a cardioid microphone so its 180° null lobe points directly at the loudest constant source (PC fans or window), not just away from the monitor.
- **Acoustic Resonance Focal Point**: Designing circular or domed ceilings in public collaborative spaces focuses sound waves into a highly amplified acoustic 'hotspot' in the center of the room. Fix: Break up concave architectural geometry using sound-diffusing baffles or acoustic dampening panels to scatter reflected sound waves.
- **Drop Ceiling Flanking Path Sound Leak**: Terminating high-STC rated soundproof partition walls at the plenum drop-ceiling grid rather than extending them to the concrete floor slab creates a massive acoustic flanking path. Fix: Extend sound isolation partition walls fully up to the structural deck slab and seal perimeter gaps with acoustic sealant.
- **Glare Discomfort in North-Facing Layouts**: Orienting desktop workstations directly facing south or west without automated shading guarantees blinding sun glare and excessive heat gain during late afternoon hours. Fix: Orient workstations to face north or east, or install automated solar tracking blinds linked to the building management system.
- **Impact Noise Bare Slab Transmission**: Installing hard surface flooring (like hardwood or tile) directly onto concrete subfloors without a resilient underlayment generates severe impact sound transmission (high IIC failure). Fix: Install a high-density rubberized or cork resilient underlayment underneath hard flooring to absorb footstep impacts.
- **Studio Acoustic Treatment Using Only Thin Wall Foam**: When a recording room applies only thin 2cm foam panels on flat walls without corner bass traps, high frequencies die while low-end room modes boom; place broadband traps in room corners and first-reflection points.
- **Recording Studio HVAC Duct Noise Flanking Path**: When acoustic isolating home recording studios, connecting HVAC supply ducts without acoustic baffle silencers allows airborne noise to bypass wall insulation via duct flanking paths; install flexible acoustic duct mufflers on HVAC runs.
- **Rigid HVAC Duct Sound Cross Talk**: Routing unlined, straight metal HVAC ductwork directly between adjacent rooms without sound attenuators acts as a speaking tube that conducts conversation noise. Fix: Install acoustic duct silencers or incorporate a minimum 10-foot flexible duct bend lined with acoustic insulation between room registers.
- **Untreated Parallel Walls Causing Studio Flutter Echo**: Recording speech or mixing audio in a room with bare parallel walls creates metallic flutter echo and low-end standing waves. Install broadband acoustic panels at first-reflection points and bass traps in room corners.
- **Lighting Lux Sensor Debounce**: Apply temporal moving average filters to ambient light lux sensors to avoid automated lighting flicker from passing cloud shadows.
- **Home Recording Studio Low-Frequency Room Node Distortion**: Operating home audio recording studios without corner bass traps allows low-frequency standing wave room nodes to distort bass monitoring accuracy. Install thick porous bass traps in room tri-corners.
- **Vertical Farming LED Spectrum Thermal Drift**: LED light fixture controllers must derate drive current based on heatsink temperature to maintain PAR spectrum stability.
- Position matte monitors perpendicular to windows and avoid unshielded overhead fixtures directly behind the seating plane; opposing light sources cast specular glare across displays, forcing brightness higher and accelerating eye fatigue.
- Pushing desk chairs flush against the rear wall forces key lights to stamp sharp distracting shadows behind the speaker. Pull seating forward to create depth separation and softer background falloff.
- Placing thin acoustic foam randomly while leaving opposing parallel hard walls bare preserves high-frequency flutter echo during recordings. Treat first-reflection points on at least one surface of each parallel pair.
- Shoving studio monitors directly against drywall corners boosts low frequencies artificially so mixes translate thin and weak elsewhere. Pull monitors slightly clear of corners and space evenly from side walls.
- Covering room walls solely with thin foam panels dampens high-frequency flutter echo while leaving boomy low-frequency corner standing waves untreated; install thick porous bass traps in room corners before fine-tuning mid-high absorption.
- Setting up a voiceover desk or podcast corner inside an empty room with parallel drywall surfaces produces harsh slap-back reflections that no noise-reduction plugin can cleanly erase. Hang broadband absorption panels or thick acoustic blankets at first-reflection points and place a heavy rug underfoot.
- Seal hollow door perimeters with acoustic compression gaskets and heavy bottom sweeps before adding wall foam inside small recording rooms. Acoustic panels tame internal reflections but do almost nothing to block outside noise leaking through unsealed air gaps.
- Filming video calls or desk tutorials using only a single ceiling overhead bulb casts dark eye sockets and flat background glare; pair soft front-angled key light with subtle bounce fill to preserve natural facial depth.
- Blending warm tungsten lamps with cool daylight panels inside one camera frame causes inconsistent skin tones that resist simple white balance fixes. Match Kelvin temperature across all key, fill, and practical fixtures.
- Leaving opposing bare drywall or glass surfaces untreated in a small studio produces rapid metallic flutter echo that degrades speech clarity and recording quality. Install staggered broadband absorption panels at first-reflection points on at least one wall of each parallel pair.
- Place broadband corner bass traps inside room-wall junctions before fine-tuning mid-high wall panels inside small rectangular studios. Thin surface foam leaves muddy low-frequency room modes untouched.
- Covering room walls with thin lightweight acoustic foam damps only high-frequency flutter echo while leaving boxy low-mid room modes untouched, making mixes sound artificially dead yet muddy. Prioritize dense broadband panels and corner bass traps before cosmetic high-frequency tiles.
- When a studio recording setup relies on automatic white balance by default, shifting screen glare or cloud light causes distracting color jumps mid-take that are difficult to grade later. Lock a fixed kelvin white balance matched to the primary key light before rolling.
- When studio rooms share near-identical length, width, and height dimensions, low-frequency standing waves stack sharply at the same frequencies and create severe bass peaks and nulls across the desk. Position monitors away from exact room midpoints and treat corners with thick porous bass traps.
