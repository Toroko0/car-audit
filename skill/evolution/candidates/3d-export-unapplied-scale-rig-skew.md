# Candidate: 3D Asset Exports With Unapplied Scale Breaking Rig Deformation
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting meshes with non-uniform object scale transforms into game engines or animation rigs skews bone rotations, collision shapes, and normal shading unexpectedly. Apply scale and rotation transforms to unit identity before skinning, UV unwrapping, or glTF/FBX export.
Source Context: real-time 3d asset export pipeline
Evidence: Animated limbs shear unevenly upon engine import whenever source mesh transforms retain unapplied scale ratios.
