# Candidate: Software-Only Emergency Stop Without Hardware Relay
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Implementing an emergency stop solely in high-level control software fails to cut actuator power when the main compute loop hangs or deadlocks. Wire E-stop switches through a hardware safety relay that removes motor bus power independently of software.
Source Context: Autonomous mobile robot safety architecture
Evidence: Actuators remain energized during a kernel panic or control-loop deadlock if E-stop relies on software polling
