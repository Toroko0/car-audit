# Candidate: Missing Limit Switch Debounce and Software Soft-Limits Crashes Actuators
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Homing robotic linear axes strictly against mechanical endstops with no redundant software soft-limits allows noisy limit switches or loose belts to slam carriages hard into frames. Combine debounced hardware homing switches with conservative firmware travel envelopes and current-limit stalling checks.
Source Context: CNC and robotic actuator safety
Evidence: A disconnected endstop cable caused full-speed carriage collision until redundant firmware travel soft-limits were enforced.
