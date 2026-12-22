# Candidate: Software-Only Emergency Stop Fails When Control Loop Hangs
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Routing an emergency stop solely through firmware polling leaves actuators energized if the main microcontroller deadlocks or hangs. Wire physical E-stop switches to cut actuator power through a hardware safety relay or safe-torque-off circuit independent of software execution.
Source Context: industrial and autonomous robotics safety design
Evidence: Freezing the main control thread left motor outputs holding their last duty cycle even while the software E-stop button was pressed.
