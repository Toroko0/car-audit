# Candidate: 3D Web Assets Skipping Mesh Decimation
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Shipping raw high-poly sculpting meshes directly into interactive web viewers stalls mobile GPUs and spikes bundle download size. Decimate geometry, bake normal maps, and compress textures before publish.
Source Context: Interactive WebGL 3D asset optimization
Evidence: Product viewer crashes low-memory mobile tabs due to an unoptimized multi-million triangle mesh.
