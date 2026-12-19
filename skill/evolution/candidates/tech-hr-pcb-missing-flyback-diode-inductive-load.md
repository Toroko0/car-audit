# Candidate: Inductive Relay Driver Missing Flyback Diode Protection
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When a PCB drives relays, solenoids, or DC motors through MOSFETs without a reverse-biased flyback diode across the coil, inductive voltage spikes destroy switching transistors; place a fast-recovery flyback diode close to the inductive load.
Source Context: Hardware schematic review
Evidence: Switching MOSFETs failed repeatedly on coil turn-off until flyback diodes were added.
