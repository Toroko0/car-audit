# Candidate: Switching Regulator Noise Coupling Into Analog Traces
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing sensitive analog sensor traces adjacent to or beneath a switching regulator inductor couples high-frequency ripple into ADC readings. Isolate analog ground returns and keep switching loops physically separated from analog front-ends.
Source Context: Mixed-signal embedded PCB layout
Evidence: ADC measurements exhibit periodic ripple matching the buck converter switching frequency when traces cross the inductor keep-out zone
