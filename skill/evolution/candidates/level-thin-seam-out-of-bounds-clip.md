# Candidate: Level Geometry Allows Out-of-Bounds Clipping Through Thin Corners
Target: playbooks/technology/games-and-interactive/level-design-and-onboarding.md
Rule: Test wall-corner intersections with continuous collision sweeps and place safety kill-planes or teleport-back bounds beneath playable maps. Players slipping through thin seams fall forever or break speedrun progression.
Source Context: 3D platformer leaving unbacked floor seams beside decorative sloped ramps
Evidence: Playtesters clipped beneath the map during sprint jumps; sealing seam collisions and adding recovery teleport volumes kept play contained.
