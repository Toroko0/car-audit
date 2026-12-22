# Candidate: Skipping 3D Asset Scale Calibration Breaks Downstream Engine Imports
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting meshes with unapplied non-uniform scale or mismatched centimeter-vs-meter unit conventions causes physics colliders, rigging bones, and lighting rigs to misbehave upon import. Apply transforms to unity scale and enforce a single documented scene unit standard before every DCC export.
Source Context: 3D asset production pipeline
Evidence: Unapplied object scales warped skeleton animations and broke collision bounding boxes after importing assets into the game engine.
