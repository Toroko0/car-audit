# Candidate: Motor Stall Brownout Reset Loop
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Powering high-inrush actuators and logic rails from one loosely decoupled supply lets stall spikes dip MCU voltage below brownout threshold. Isolate actuator rails and size bulk capacitance for worst-case stall draw.
Source Context: Battery-powered robotics controller board
Evidence: Robot reboots repeatedly whenever a wheel hits an obstacle under full torque.
