# Candidate: PPG Sensor Motion Artifact Distortion
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Processing optical photoplethysmography (PPG) heart rate sensor signals during exercise without 3-axis accelerometer motion cancellation causes severe pulse reading errors. Fix: Pass raw optical PPG sensor data and simultaneous accelerometer streams through an adaptive LMS noise cancellation filter.
Source Context: processing raw heart rate sensor streams in a fitness smartwatch application.
Evidence: Smartwatch heart rate displays an inaccurate 170 BPM during light jogging because arm motion cadence mimics optical pulse signals.
