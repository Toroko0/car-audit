# Candidate: Setting Extreme Near-Far Camera Clip Ratios Causing Z-Fighting

Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Pairing a tiny near-clip distance with a huge far-clip plane exhausts depth-buffer precision across distant geometry, causing visible surface flickering and shadow acne. Tighten both camera clipping bounds to match the actual scene scale.
Source Context: Real-time 3D scene rendering review inspecting distant coplanar surfaces
Evidence: Depth buffers distribute most precision close to the near plane, so ratios above 100000 to 1 collapse distant depth steps and merge adjacent surfaces.
