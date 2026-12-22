# Candidate: 3D Models With Inverted Face Normals Render Invisible Inside Engines
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting meshes after negative-scale mirroring without recalculating face normals flips polygon winding inward so backface-culled game engines render holes across walls or characters. Enable face-orientation overlays and recalculate outward normals before exporting FBX or glTF assets.
Source Context: 3D asset modeling and export
Evidence: Backface culling exposed inside-out mirrored armor pieces immediately upon engine import prior to normal recalculation.
