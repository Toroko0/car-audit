# Candidate: Unfiltered IMU Vibration Noise Destabilizes Robotic Attitude Loops
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Feeding raw high-frequency accelerometer and gyroscope samples directly into a PID attitude loop lets motor frame harmonics saturate derivative gains and cause violent oscillation. Mount IMUs on vibration-damping isolation foam and apply low-pass or notch filtering tuned to motor resonance frequencies.
Source Context: autonomous drone and mobile robotics control
Evidence: Enabling a notch filter tuned to propeller resonance stopped high-frequency motor heating and smoothed hover control outputs.
