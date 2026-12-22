# Candidate: Robotics Emergency Stop Software Only
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Handling emergency stop switches solely in software fails to cut actuator power when the main controller hangs or bus frames stall; wire a physical safety relay or contactor to remove actuator drive power independently of firmware.
Source Context: Mobile manipulator safety interlock design
Evidence: During bench testing a frozen control thread ignored the software e-stop input for several seconds while wheels continued turning at command speed.
