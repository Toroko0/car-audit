# Candidate: Exporting 3D Meshes With Unapplied Scale Transforms
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting 3D assets to glTF or FBX with unapplied non-uniform object scale or rotation transforms distorts rigged animations and physics colliders in game engines. Freeze and apply all object transforms before skinning or export.
Source Context: 3D asset and game-engine pipeline
Evidence: Character limbs shear during skeletal animation when parent mesh scale was left at non-unit values
