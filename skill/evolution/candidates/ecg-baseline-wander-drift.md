# Candidate: ECG Baseline Wander Drift
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Reading raw electrocardiogram (ECG) lead signals without filtering out low-frequency respiration movement causes baseline wander that obscures critical QRS complex peaks. Fix: Apply a digital high-pass filter (e.g., 0.5Hz cutoff) to raw ECG sensor data to remove respiration baseline wander.
Source Context: developing an ECG waveform visualization screen for a mobile health app.
Evidence: The automated arrhythmia detection algorithm misinterprets breathing movement as heart block anomalies because the baseline wanders off-screen.
