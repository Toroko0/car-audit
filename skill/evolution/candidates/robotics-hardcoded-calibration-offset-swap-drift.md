# Candidate: Hardcoded Calibration Offsets Break Swapped Robotics Sensors
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Embedding factory IMU or encoder zero-offsets directly inside firmware source code causes subtle heading drift or joint-limit crashes whenever field technicians replace a sensor module. Store per-unit calibration parameters in versioned non-volatile storage and validate checksums at boot.
Source Context: Autonomous mobile robot sensor calibration and field service workflow
Evidence: Replacing a damaged wheel encoder triggers immediate steering oscillation because firmware still applies the old unit's compiled bias constants.
