# Candidate: PCB Decoupling Capacitor Via Inductance
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Placing bypass capacitors far from IC power pins or routing them through long shared traces adds parasitic inductance that degrades high-frequency transient decoupling; place capacitors adjacent to each supply pin with short wide connections directly to plane vias.
Source Context: High-speed microcontroller PCB layout review
Evidence: Brownout resets occurred under load spikes until decoupling capacitors were relocated directly next to the supply pins.
