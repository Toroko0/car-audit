# Candidate: 3D Prop Exported With Off-Center Origin Pivot
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When exporting 3D props with world-space origins left far from the mesh base, objects float or orbit erratically when placed in scenes; center the pivot at the logical floor contact or hinge before export.
Source Context: Motion library asset kit slowing layout assembly due to inconsistent floating object pivots
Evidence: Snapping origins to bottom center made drag-and-drop placement accurate immediately.