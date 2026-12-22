# Candidate: Frame-Rate-Dependent Physics Breaks Gameplay Across High-Refresh Monitors
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Updating jump arcs, movement speed, or cooldowns directly inside the variable render frame loop speeds up or slows down gameplay across 60 Hz, 144 Hz, and 240 Hz screens. Decouple simulation logic into a fixed-timestep accumulator loop and interpolate rendered visuals separately.
Source Context: real-time game physics and netcode
Evidence: Frame-coupled movement deltas altered jump heights and weapon fire rates drastically between low-spec and high-refresh clients.
