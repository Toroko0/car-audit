# Candidate: Robotics Watchdog Timer Missing Under Software E-Stop
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Relying purely on software exception handlers to zero motor commands leaves actuators energized if the main control loop freezes or drops serial packets. Pair a hardware emergency-stop relay cutting actuator power with a strict communication watchdog that disables torque within milliseconds of missed heartbeats.
Source Context: autonomous mobile robot actuator safety
Evidence: Stalled host processes hold the last commanded wheel velocity until a hardware watchdog or physical e-stop interrupts drive power.
