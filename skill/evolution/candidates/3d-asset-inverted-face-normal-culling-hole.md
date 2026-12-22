# Candidate: 3D Asset Inverted Face Normal Culling Hole
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting modeled geometry with flipped polygon normals causes back-face culling to render invisible holes inside game engines; enable face-orientation overlay checks and recalculate normals outward prior to export.
Source Context: Real-time 3D prop asset QA review
Evidence: Imported modular wall panels appeared transparent from interior camera angles until flipped normals were unified outward.
