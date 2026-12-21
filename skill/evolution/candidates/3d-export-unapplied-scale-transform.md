# Candidate: 3D Asset Exports Deliver Unapplied Scale Transforms Breaking Rigs
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Freeze and apply object scale, rotation, and pivot origin transforms before exporting 3D meshes or handing assets to rigging and game-engine teams. Non-uniform unapplied scale distorts animations, normal shading, and collision bounds downstream.
Source Context: Motion pipeline importing artist-modeled props scaled unevenly inside the source tool
Evidence: Skeletal rigs skewed limbs unpredictably inside the target engine; adding a pre-export apply-transforms checklist eliminated import distortion.
