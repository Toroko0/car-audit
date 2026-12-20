# Candidate: PCB Decoupling Capacitors Placed Too Far From IC Power Pins
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing high-frequency ceramic bypass capacitors inches away from microcontroller or regulator supply pins introduces parasitic trace inductance that ruins transient suppression and triggers brownout resets or EMI failures. Place decoupling capacitors directly beside each power-ground pin pair with short wide return paths.
Source Context: high-speed pcb layout review
Evidence: Supply rails exhibit ringing and unexpected resets under fast switching loads when bypass caps sit across long narrow traces.
