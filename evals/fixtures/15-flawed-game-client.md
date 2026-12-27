---
expected_pillar: technology
expected_leaf: technology/games-and-interactive/camera-controls-and-game-feel.md
expected_file: src/game/player-camera-input.cs
expected_blocker: true
expected_categories: [camera-collision, input-buffering, hitbox-fairness, remapping, audio-only-telegraph]
---
# Spec: Action Platformer Camera, Input & Encounter Spec

## Camera & Controls
- Third-person spring-arm camera snaps straight to maximum zoom with no sphere-cast collision clamping inside narrow dungeon corridors.
- Movement and jump actions read hardcoded `KeyCode.W`, `KeyCode.Space`, and `KeyCode.E` directly with no remappable action map or non-QWERTY glyph updates.
- Jump presses occurring 50–100ms before landing are discarded until the ground contact boolean turns true.

## Combat Fairness & Feedback
- Spike and enemy hazard hitboxes extend 15% beyond their visible sprite artwork edges to prevent "missed" hits.
- Off-screen ambush attacks trigger only an audio warning sting with no screen-edge directional indicator or visual telegraph.
- Boss room checkpoints save right before a 40-second unskippable intro cutscene.
