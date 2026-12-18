# Candidate: Quadrature Encoder Cross Talk Glitch
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Routing unshielded quadrature optical encoder signal wires parallel to high-current PWM motor power cables induces electrical noise that triggers false pulse counts. Fix: Use shielded twisted-pair cables for encoder signals, route them away from motor power lines, and add hardware RC low-pass filters.
Source Context: reading wheel odometry encoders on a differential drive mobile robot.
Evidence: The robot's dead reckoning localization drifts by meters because motor PWM switching induces extra phantom encoder pulses.
