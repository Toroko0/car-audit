# Candidate: 3D Model Exported With Overlapping UV Shells
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When unrelated faces share overlapping UV space on a baked texture atlas, shadows and decals overwrite each other across surfaces; pack unique non-overlapping UV islands with texel padding before baking.
Source Context: Game prop texture bake displaying stray dark streaks across unrelated side panels
Evidence: Re-packing UV islands with consistent margin eliminated cross-surface shadow bleed.