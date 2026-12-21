# Candidate: High-Poly Hero Mesh Reused as Distant Prop
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: When scattering un-decimated closeup assets across distant backgrounds, vertex load stalls real-time scenes with zero visual payoff; generate simplified LOD meshes for background instances before assembly.
Source Context: Interactive product viewer slowing dramatically once repeating background props were added
Evidence: Swapping distant duplicates to decimated LOD variants restored smooth frame pacing.