# Candidate: Asset Exporter Defaulting Roughness Maps to sRGB Gamma

Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting non-color data textures such as roughness and metallic maps with the default sRGB color profile silently shifts lighting response and breaks material parity across engines. Explicitly tag data textures as linear non-color before baking or packaging exports.
Source Context: Real-time 3D asset authoring and cross-engine material export workflow
Evidence: Numerical precision documentation highlights silent distortion when nonlinear transforms apply to linear data
