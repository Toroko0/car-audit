# Candidate: 3D Motion Exports Using Non-Standard Frame Rates Causing Judder
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Rendering animation clips at mismatched decimal frame rates before compositing into integer-rate timelines produces uneven frame duplication and visible stutter during camera pans. Standardize one project-wide timebase across modeling, rendering, and editing tools prior to batch renders.
Source Context: motion graphics and 3d render pipeline
Evidence: Smooth viewport camera moves turn jittery in final delivery when scene FPS mismatches editorial timeline settings.
