# Candidate: Level Checkpoint Triggering Mid-Air or Hazard Respawn Loops

Target: playbooks/technology/games-and-interactive/level-design-and-onboarding.md
Rule: Saving a player checkpoint on frame contact with a moving platform or near a damage boundary leaves zero recovery margin, trapping respawns in an instant death loop. Enforce a grounded, hazard-free safe zone buffer of at least two character widths and reset transient enemy states on checkpoint reload.
Source Context: Action platformer game testing automated respawn recovery near pits
Evidence: Verified against interactive accessibility and error-recovery testing practices for state transitions.
