# Candidate: 3D Asset Export With Unapplied Object Scale
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When exporting rigged or physics-enabled 3D assets with unapplied non-uniform scale, downstream engines distort normals, animations, and colliders; freeze transforms and apply scale to 1 before export.
Source Context: Motion graphics asset handoff from modeling tool into real-time rendering engine
Evidence: Imported characters skewed during bone rotation until object scales were applied and re-exported.