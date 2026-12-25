---
id: technology/games-and-interactive/level-design-and-onboarding
pillar: technology
subdomain: games-and-interactive
tags: [level-design, onboarding, accessibility, difficulty-curve, ux]
file_types: []
---
# Domain Playbook: Level Design and Onboarding

*Covers: First-5-minute onboarding, spatial sightlines, teach-test-twist pacing, checkpoint fairness, and colorblind/motor accessibility.*

## Map
- **First-5-Minute Flow**: Trace boot -> title -> first interactive input -> first core mechanic mastery -> first meaningful reward.
- **Spatial Affordances & Sightlines**: Audit landmarks, lighting/color leading lines, choke points, cover balance, and clear vs blocked paths.
- **Teach-Test-Twist Arc**: Verify every mechanic is taught in a safe sandbox, tested under low pressure, and combined under high pressure.
- **Checkpoints & Backtracking**: Map respawn locations, shortcut unlocks, dead-end traps, and co-op/multi-entity collision widths.
- **Accessibility & Comfort**: Inspect colorblind palettes (non-color redundancy), remappable controls, one-handed/hold-vs-toggle options, subtitles, and motion/FOV safety.

## Simulate
- **Time-to-First-Play Audit**: Time from pressing "New Game" to player character control; flag > 90 seconds of unskippable logos/cutscenes/text dumps as Day-1 drop-off hazard.
- **5-Minute Silent Playtest**: Strip all spoken explanation and watch a naive player navigate Level 1; track where they hesitate > 15s, misread interactive props, or die to untaught hazards.
- **Colorblind & Contrast Simulation**: View UI, enemy silhouettes, status rings, and puzzle wires in Deuteranopia, Protanopia, Tritanopia, and grayscale; require 100% distinction via shape, icon, or pattern (`contrast >= 4.5:1`).
- **One-Handed / Remap Ergonomics Check**: Attempt core onboarding + combat using remapped keys or toggle-instead-of-hold settings; flag impossible simultaneous chord inputs or unremappable hardbound keys.
- **Map Geometry & Spawn Trap Audit**: Check doorway widths (>= 2x character capsule for co-op/NPC passing), pitfall escape paths, and spawn-camp line-of-sight distance in PvP maps.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Modal text-wall tutorial | 8 consecutive popups explain controls before player moves | Players mash skip, learn nothing, and die confused in encounter 1 |
| Red-vs-green-only telemetry | Ally/enemy or safe/lava puzzles differ solely by hue | ~8% of male players cannot tell friend from foe or hazard |
| Sudden mechanics spike | Level 1 teaches jump; Level 2 requires mid-air dash-cancel | Massive player churn at specific level bottleneck |
| Invisible-wall ambiguity | Identical knee-high rock is climbable in zone A, solid in zone B | Breaks player trust and induces endless wall-humping |
| Checkpoint before long dialog | Dying on boss respawns player before 45s unskippable trigger | Turns challenging encounter into infuriating chore |
| Asymmetric PvP spawn sightline | Team A sees Team B spawn exit within 2s of round start | Immediate spawn-trapping destroys match fairness |

## Edge Cases
- **Aspect ratio / ultrawide & Steam Deck 800p**: Tutorial prompts or critical minimap markers clip off-screen at 21:9 or become unreadable 6pt font on handhelds.
- **Motion sickness / head-bob / low FOV**: Forced < 65-degree FOV, chromatic aberration, or camera shake without toggle causes nausea within 10 minutes.
- **Co-op tether & camera split**: Second player lags behind in puzzle room while Player 1 triggers doorway cutoff, trapping Player 2.
- **Audio-only hazard cues**: Stealth enemy or off-screen sniper relies 100% on stereo sound without directional visual indicator for deaf/muted players.

## Personas
- **First-5-Min Impatient Newcomer**: Skips every popup immediately; learns only from spatial affordances and immediate safe feedback.
- **Deuteranopia / Low-Contrast Player**: Sees red and green identically; relies on shapes, silhouettes, and icon labels.
- **One-Handed / Toggle-Mode Player**: Cannot hold 3 simultaneous keys or mash rapid QTE buttons; needs full remapping and hold-to-toggle.
- **PvP Spawn-Camper**: Immediately sprints to highest sightline at `t=0` to exploit asymmetric cover and choke points.

## Line-Level & Implementation Checks
- **Color-independent telemetry**: Check every UI/world indicator spec (ally/enemy, safe/hazard, puzzle wires) pairs hue with a distinct shape, icon, or pattern and meets `>= 4.5:1` contrast.
- **Input remapping & hold-toggle parity**: Verify control bindings avoid hard-coded key literals, allow remapping every action, and offer toggle alternatives for sustained holds or rapid mashing.
- **Geometry clearance & spawn sightlines**: Check doorway/corridor widths (`>= 2x` character capsule) and PvP spawn-to-exit sightline distances in level blockout specs.
- **Time-to-first-action budget**: Count unskippable intro screens/cutscenes before player movement; flag > 90s before first interactive control.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Onboarding Tutorial Front-Loading Text Modals Over Playable Verbs**: Blocking the opening minutes of a game with sequential full-screen text popups forces players to memorize mechanics out of context and spikes early drop-off. Introduce core verbs one at a time inside safe playable rooms with clear visual affordances and immediate positive feedback.
- **Game Tutorial Soft-Lock UI Input Freeze**: Disabling general player UI input during forced onboarding step without action completion timeout soft-locks player progress if target objective triggers fail. Add an automated fallback timer to restore UI interactivity.
- **Modal Tutorial Walls Blocking First-Minute Play**: Presenting consecutive modal text popups before allowing player movement causes steep first-minute drop-off. Introduce core mechanics incrementally through safe, interactive micro-challenges in the opening level.
- **Game Onboarding Front-Loading Wall-of-Text Tutorials**: When level-one onboarding locks players into modal text popups explaining every system before they act, retention drops steeply in the first five minutes; teach one mechanic at a time through playable level geometry.
- Building open arenas with uniform lighting and cluttered props leaves players wandering aimlessly after respawns or cutscenes instead of spotting the next doorway immediately. Guide player navigation subconsciously with lighting contrast, architectural leading lines, and distinct landmark silhouettes.
- Binding movement and actions strictly to WASD with no in-game remapping menu frustrates left-handed, AZERTY, and adaptive-controller players right on launch. Expose full input remapping persisted per user profile alongside automatic glyph updates for connected controllers.
- Conveying off-screen threats or switch activations purely through sound effects excludes hard-of-hearing players and muted handheld play. Pair critical audio cues with clear directional visual indicators.
- Freezing the screen with modal text paragraphs before letting players press buttons teaches controls poorly and breaks emotional momentum during opening encounters. Introduce one mechanic per safe low-stakes room using diegetic visual cues and optional skippable prompts.
- Forcing veteran or restarting players through lengthy unskippable onboarding cutscenes and modal prompts creates immediate abandonment before the core loop begins. Provide a clearly labeled skip option while keeping contextual control hints accessible inside the pause menu.
- Presenting multi-paragraph modal tutorials before letting players move or act spikes early quit rates during the first five minutes; introduce one mechanic at a time through safe interactive prompts woven into the opening level.
- Distinguishing friendly versus hostile units or danger zones purely with red and green hue swaps renders critical combat hazards unreadable for color-vision-deficient players. Pair every color state with distinct iconography, silhouettes, shapes, or texture patterns.
- Saving retry checkpoints prior to long dialogue or camera pans forces repeated wasted time after every difficult encounter failure. Place respawn checkpoints immediately before active gameplay control resumes.
- Placing vertical drops or side-path exits outside initial camera framing forces players to guess blindly and suffer unfair hazards; use lighting contrast, leading geometry lines, or safe preview ledges to telegraph valid paths.
- Placing critical drops below camera edges with no leading light, coins, or landing cues makes players mistake fatal pits for valid paths. Frame safe landing zones with clear visual guidance.
- Use consistent visual language such as distinct silhouette, lighting rim, or color accent to differentiate interactive traversal surfaces from static background geometry. Low-contrast ledges leave players wandering aimlessly in search of the exit.
- Placing a single-use progression key inside a room where physics or hazard states can destroy or bury it permanently blocks level completion. Mark critical items indestructible and respawn them at a reachable anchor on room reload or out-of-bounds detection.
- Test wall-corner intersections with continuous collision sweeps and place safety kill-planes or teleport-back bounds beneath playable maps. Players slipping through thin seams fall forever or break speedrun progression.
- Teach core controls through safe, interactive play spaces with contextual signifiers rather than sequential blocking modal dialogs. Multi-screen text overlays at launch cause players to skip instructions without retaining mechanics and abandon early sessions.
- Letting players spend or drop a mandatory onboarding item prior to the trigger gate permanently blocks tutorial progression. Respawn required items automatically or add a safe stage reset prompt.

- Never convey team affiliation, hazard state, or objective status with color alone; pair every color cue with a secondary channel such as distinct shape, pattern, icon, text label, or audio cue, and preserve minimum luminance contrast (4.5:1 standard UI, 3:1 large elements).
- Subtle low-contrast climbable ledges and onboarding prompts disappear completely for players on dim screens or with reduced contrast sensitivity; maintain at least a 4.5 to 1 luminance contrast ratio for critical text and pair environmental clues with distinct silhouettes.
- Leaving heavy motion blur, screen shake, and narrow field-of-view settings enabled by default causes motion sickness and early player churn before onboarding finishes. Default to moderate camera motion with an accessible toggle presented during initial setup.
- Saving a player checkpoint on frame contact with a moving platform or near a damage boundary leaves zero recovery margin, trapping respawns in an instant death loop. Enforce a grounded, hazard-free safe zone buffer of at least two character widths and reset transient enemy states on checkpoint reload.
- When a player restarts an introductory stage mid-way through, un-cleared hint flags prevent control prompts from reappearing and leave the player stuck on blocked actions. Reset every onboarding state flag and trigger collider atomically whenever the tutorial scene reloads.
- When a first-person tutorial launches with uncalibrated high camera sensitivity and motion blur enabled by default, new players overshoot targets and experience nausea before completing the first room. Offer a quick look-calibration prompt with moderate defaults and separate horizontal and vertical sensitivity sliders.
- Hardcoding fixed-pixel onboarding tooltips clips control hints or covers interactive objectives when players raise subtitle or interface scale above 100 percent. Use auto-sizing containers tested at maximum accessibility font scale and narrow aspect ratios.
