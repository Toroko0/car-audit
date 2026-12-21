# Candidate: 3D Motion Export Omits Frame-Rate Lock Causing Speed Mismatch
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Baking character animations at 30 fps while importing them into a 60 fps compositor timeline without explicit retiming produces jittery playback or halved clip durations. Standardize project frame rate across modeling, rigging, and rendering stages before export.
Source Context: 3D animation asset handoff pipeline checklist
Evidence: Imported turntable animations play at double speed inside the video compositor due to mismatched scene frame-rate settings.
