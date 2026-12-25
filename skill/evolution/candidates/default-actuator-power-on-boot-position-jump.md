# Candidate: Joint Controllers Booting to Zero Torque Before Homing

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: When servo amplifiers enable torque output at startup using a default zero-position setpoint, arms snap violently toward home and endanger nearby operators. Initialize command setpoints to the live measured joint angle before closing the servo loop and require a controlled homing sequence.
Source Context: industrial manipulator firmware startup validation
Evidence: Motion-control commissioning checklists identify unaligned initial setpoints as a recurring cause of startup step-impulse collisions.
