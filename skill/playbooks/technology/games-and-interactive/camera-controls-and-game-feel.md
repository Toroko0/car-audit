---
id: technology/games-and-interactive/camera-controls-and-game-feel
pillar: technology
subdomain: games-and-interactive
tags: ["camera", "game-feel", "input-buffering", "hitboxes", "accessibility"]
file_types: ["*.cs", "*.cpp", "*.gd", "*.ts", "*.json", "*.md", "*input*", "*camera*", "*hud*"]
---
# Domain Playbook: Camera, Controls & Game Feel

*Covers: Third-person and 2D camera collision, coyote time and jump input buffering, hitbox-to-sprite fairness, remappable action layers, multimodal audio/visual telegraphs, living-room HUD legibility, non-modal onboarding, and instant boss retry flow.*

## Map
- Inventory input bindings, action-map configs, controller/glyph prompt systems, and accessibility settings.
- Map camera rigs, spring-arm/sphere-cast collision clamping, FOV/shake settings, and indoor corridor zones.
- Locate player hurtboxes, lethal hazard hitboxes, jump/dash state machines, and buffering timers.
- Check critical combat/hazard audio cues, subtitle/HUD scaling rules, tutorial triggers, and boss checkpoint placements.

## Simulate
1. **Wall-Hugging Camera in Narrow Corridors**:
   - Slide the player tightly along a corner or low ceiling while sweeping the camera. Without cushioned sphere-cast clamping and damped zoom recovery, the viewport clips inside backface geometry and destroys spatial orientation.
2. **Last-Millisecond Platform Edge & Landing Jumps**:
   - Press jump 60ms before touching the ground or 80ms after walking off a ledge. Without input buffering and coyote time, controls feel sticky and drop player intent during fast chains.
3. **Muted / Handheld / Couch-Distance Playtest**:
   - Mute game audio and view the UI from a living-room distance. Off-screen attacks signaled only by sound become unreadable, and tiny desktop-tuned subtitles force players to pause mid-action.
4. **Repeated Boss Retry Loop**:
   - Die repeatedly to a late-stage boss encounter. Unskippable intro cutscenes or long empty run-backs turn fair challenge into frustration and drive rage-quits.

## Line-Level & Implementation Checks
- **Remappable Action Layer**: Confirm gameplay scripts read logical actions (e.g., `Jump`, `Interact`) rather than hardcoded physical key codes, and prompt glyphs update dynamically for active keyboard/gamepad layouts.
- **Forgiving Hitboxes & Timing**: Verify lethal hazard colliders sit slightly inside visible artwork silhouettes, and critical traversal actions implement short input buffers (~80–120ms) and coyote windows.
- **Cushioned Camera Collision**: Confirm spring-arm or follow cameras use sphere/capsule casts (not bare point raycasts) with damped return interpolation and user-toggleable screen shake/motion blur.
- **Multimodal Cues & Legible UI**: Check every critical audio telegraph has a paired visual/directional indicator, and subtitles/HUD text meet minimum viewing-distance scale with high contrast.

## Verification Commands
```bash
# Scan gameplay code for hardcoded key checks or unguarded audio-only cue names
rg -ni "(GetKeyDown\(\"|KeyCode\.[A-Z]\b|e\.key === ['\"][a-z]|playSoundOnly)" *input* *player* *camera* *.cs *.gd *.ts 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Hardcoded physical key bindings** | Actions bound straight to `W/A/S/D` or fixed keycodes | Non-QWERTY layouts and accessibility players cannot remap or play comfortably |
| **Oversized hazard hitboxes** | Colliders extend past visible spike or enemy sprites | Near-miss deaths in empty pixels read as unfair, broken game rules |
| **Point-raycast or unclamped camera** | Third-person camera ignores corridor geometry | Viewport clips into walls or snaps harshly, causing disorientation |
| **Zero input buffering on landing** | Jump pressed milliseconds before touchdown is dropped | Controls feel sluggish and unreliable during rapid platforming chains |
| **Audio-only danger telegraphs** | Off-screen attacks fire with no visual or screen-edge cue | Muted handheld and hard-of-hearing players miss lethal incoming hits |
| **Front-loaded modal tutorial walls** | Multiple popup text screens block first playable action | Players click through unread and forget core controls immediately |

## Edge Cases
- **Non-QWERTY & Split-Layout Glyphs**: Showing hardcoded `"Press E"` or `"WASD"` prompts even after a player remaps keys or switches to AZERTY/gamepad leaves UI instructions actively misleading.
- **Dynamic Aspect-Ratio Cutoffs**: HUD anchors pinned with fixed pixel offsets clip off ultrawide or 4:3/Steam Deck screens when not anchored to safe-zone percentages.
- **Motion-Sickness Triggers**: Locked narrow FOV, unrequested camera roll, or excessive un-toggleable hitstop/head-bob causes physical discomfort and refunds.
- **Unskippable Post-Checkpoint Cutscenes**: Placing an autosave before a 30-second dialogue scene makes every boss retry replay the entire cinematic with zero skip option.

## Personas
- **Player (Keyboard / Gamepad / Handheld)**: Expects crisp, responsive controls, fair hitboxes, remappable keys, clear visual warnings, and readable text at any viewing distance.
- **Accessibility Reviewer**: Checks multimodal cue redundancy, caption scaling, contrast, reduced motion toggles, and full input remapping without hold-only traps.
- **Gameplay Engineer / Designer**: Maintains action maps, camera collision clamping, timing windows, and forgiving collision margins across levels.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When a third-person camera ignores nearby wall collisions or snaps distance without smoothing, tight corridors break player orientation; raycast with a cushioned sphere collider and damp zoom transitions smoothly.
- When enemy or spike colliders extend past visible artwork, players suffer near-miss deaths that read as broken rules; size lethal hitboxes slightly smaller than the visual silhouette to feel fair and generous.
- When jump inputs pressed milliseconds before touching ground are discarded outright, controls feel sticky during fast chains; store the press in a brief 100ms input buffer and execute immediately on landing.
- When gameplay actions bind straight to hardcoded keys, international keyboards and accessibility players cannot play comfortably; route inputs through an action map with full remapping and dynamic prompt icons.
- When off-screen attacks or timers rely solely on sound cues, muted handheld players and hard-of-hearing users miss vital warnings; pair every critical audio cue with a clear visual flash or directional indicator.
- When testing subtitles and inventory labels only two feet from a desktop monitor, text becomes unreadable from sofa viewing distances; enforce comfortable minimum angular text sizes and test on a living-room screen.
- When players hit consecutive modal instruction screens before touching core controls, retention drops and mechanics are forgotten; introduce one control at a time inside safe interactive spaces.
- When placing checkpoints ahead of unskippable story scenes or long walks to a boss room, repeat failures feel punishing and slow; spawn retries straight at the arena entrance with instant rematch flow.
- When coyote time is omitted after walking off a platform edge, jump presses fired a few frames past the lip vanish and feel unresponsive; grant an 80–120ms grace window that cancels immediately once jump executes or a forced knockback triggers.
- When UI prompt glyphs hardcode keyboard letters or anchor HUD elements to fixed pixel offsets, controller players and ultrawide/handheld screens see wrong bindings or clipped bars; drive glyphs from the active input device and anchor HUD panels to percentage safe zones.
