# Candidate: 3D Asset Exporting Inverted Face Normals
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting meshes with inverted face winding looks fine in two-sided authoring viewports yet renders see-through inside backface-culled real-time engines. Recalculate outward normals and inspect with backface culling enabled.
Source Context: Real-time 3D asset export QA checklist
Evidence: Tabletop panel disappears from front angles after importing the glTF file into WebGL.
