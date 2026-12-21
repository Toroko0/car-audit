# Candidate: 3D Character Rig Exported Off Origin
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting meshes or skeletal rigs offset from world origin makes snapping, orbiting, and physics colliders behave unpredictably downstream. Zero pivot transforms to floor center before final export.
Source Context: 3D character asset handoff QA
Evidence: Imported prop rotates around an invisible point meters away from its visual mesh.
