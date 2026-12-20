# Candidate: 3D Asset Pipeline Exports Unapplied Scale Causing Rig Distortion
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting rigged 3D meshes with non-uniform unapplied object scale transforms produces skewed bone rotations and mismatched collision bounds inside real-time game engines. Freeze and apply transforms uniformly before binding armatures or exporting interchange files.
Source Context: 3D character and prop asset export handoff pipeline
Evidence: Imported meshes stretch along local axes during animation playback until object scales are reset to uniform identity values.
