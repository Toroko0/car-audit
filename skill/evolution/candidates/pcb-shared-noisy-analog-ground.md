# Candidate: High-Current Return Sharing Sensitive Analog Ground
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When motor or LED driver return paths traverse sensitive sensor ground traces, IR voltage drops corrupt ADC measurements; separate high-current and analog return paths to join cleanly at a single star ground point.
Source Context: Sensor board experiencing periodic reading spikes whenever an actuator pulsed on
Evidence: Rerouting the actuator return trace directly to the supply entry removed the coupled ADC noise.
