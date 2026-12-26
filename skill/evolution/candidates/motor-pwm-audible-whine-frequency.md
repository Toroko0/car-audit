# Candidate: Motor PWM Frequency Inside Audible Range
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: When switching brushed motor or fan PWM inside the 1 to 8 kHz band, windings emit piercing acoustic whine inside quiet rooms; raise PWM frequency above 20 kHz while verifying MOSFET switching loss stays safe.
Source Context: Desktop robotics prototype receiving noise complaints during low-speed positioning moves
Evidence: Increasing timer PWM above 22 kHz eliminated audible coil whine completely during quiet operation.
