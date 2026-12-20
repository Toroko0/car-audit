# Candidate: 3D Asset Exported With Non-Unit Scale and Offset Pivot
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When 3D models export to real-time engines with unapplied transforms or world-offset pivots, physics colliders distort and rotation animations orbit off-center; freeze scale to 1.0 and snap pivots to the base center before export.
Source Context: Real-time 3D asset pipeline audit
Evidence: Unapplied object scales broke collider sizing and animation rigging on engine import.
