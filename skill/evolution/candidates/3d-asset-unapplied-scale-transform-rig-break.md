# Candidate: 3D Asset Unapplied Scale Transform Rig Break
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting rigged or animated 3D meshes with non-uniform unapplied object scale causes skewed child joints and broken physics colliders inside target engines; apply all scale and rotation transforms before skinning and export.
Source Context: Real-time 3D asset export pipeline
Evidence: Imported prop meshes rotated obliquely along parent bone axes until object scales were frozen to 1.0 before FBX export.
