# Candidate: Physics Interpolation Requires Reset on Teleports
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: When using fixed-timestep physics interpolation to eliminate high-refresh jitter, keep movement updates inside the physics tick and call `reset_physics_interpolation()` immediately after teleports, respawns, or snap corrections so entities do not streak across the screen between old and new transforms.
Source Context: Real-time game loop with decoupled rendering and physics ticks
Evidence: Snapping a body to a new coordinate without resetting its interpolation buffer visually slides the entity across the entire map for one physics tick.
