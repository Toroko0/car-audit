# Candidate: Variable Frame Rate NLE Stutter
Target: playbooks/creative-and-media/audio-and-video/_index.md
Rule: Editing screen capture or mobile video recorded with Variable Frame Rate (VFR) directly in professional Non-Linear Editors (NLE) causes dropped frames and audio desync. Fix: Transcode VFR recordings to a Constant Frame Rate (CFR) intermediate codec (like ProRes or DNxHR) before editing.
Source Context: editing screen capture video footage for a software tutorial series.
Evidence: The exported video exhibits random stuttering and audio desync because the editing timeline assumes a constant 60fps while the source fluctuates between 42fps and 60fps.
