# Candidate: Robotics PID Derivative Kick On Setpoint Step
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Computing the PID derivative term on tracking error rather than process measurement triggers a sudden actuator torque spike on step setpoint changes; calculate derivative-on-measurement and apply gentle low-pass filtering.
Source Context: Closed-loop motor servo controller tuning
Evidence: Step command changes slammed gearbox joints hard until derivative calculation moved onto filtered encoder feedback.
