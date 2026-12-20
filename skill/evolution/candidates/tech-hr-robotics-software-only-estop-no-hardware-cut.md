# Candidate: Robot Emergency Stop Implemented Only in Software Loop
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: When an actuator emergency stop is routed only through a microcontroller polling loop without a hardware-wired power cutoff relay, firmware hangs disable the E-stop; wire physical E-stop switches to cut actuator power independently.
Source Context: Robotics safety audit
Evidence: A frozen control-loop thread ignored software E-stop commands until main power was physically pulled.
