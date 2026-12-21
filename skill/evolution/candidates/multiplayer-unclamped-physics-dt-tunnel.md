# Candidate: Multiplayer Physics Delta Unclamped After Pause
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Passing unclamped frame delta times after alt-tab freezes straight into collision integrators teleports entities straight through thin walls. Use fixed simulation timesteps with clamped frame accumulators.
Source Context: Game engine physics loop determinism
Evidence: Minimizing the game window briefly drops the avatar outside map boundaries on resume.
