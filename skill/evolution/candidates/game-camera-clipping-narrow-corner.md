# Candidate: Third-Person Camera Clipping Into Narrow Walls
Target: playbooks/technology/games-and-interactive/level-design-and-onboarding.md
Rule: When a third-person camera ignores nearby wall collisions or snaps distance without smoothing, tight corridors break player orientation; raycast with a cushioned sphere collider and damp zoom transitions smoothly.
Source Context: Indoor arena playtest where wall-hugging maneuvers filled the viewport with backface geometry
Evidence: Adding sphere-cast collision clamping with smooth damping eliminated blind spots in narrow hallways.
