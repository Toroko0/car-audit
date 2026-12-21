# Candidate: Non-Manifold Geometry Breaking 3D Baking
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When meshes contain interior stray faces, inverted normals, or unmerged seam vertices, texture bakers and 3D slicers produce dark blotches; run manifold cleanup and recalculate normals outward before export.
Source Context: Product visualization asset exhibiting unexpected black patches after ambient-occlusion baking
Evidence: Merging duplicate vertices and removing two hidden internal faces cleared the baked artifacts completely.