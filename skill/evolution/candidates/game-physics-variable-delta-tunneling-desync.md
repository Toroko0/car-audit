# Candidate: Variable Frame Delta Destabilizes Physics Step Integration
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Stepping physics and collision resolution directly with raw variable frame delta-time lets slow frames tunnel fast projectiles through thin walls and desync multiplayer clients. Use a fixed-timestep accumulator for simulation updates while interpolating rendered transforms separately.
Source Context: Cross-platform action game physics and simulation loop
Evidence: Clients dropping briefly to 15 fps see moving characters clip through floor colliders that hold solidly at 60 fps.
