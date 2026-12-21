# Candidate: Relay Driver Circuits Omit Flyback Diode Clamps Across Inductive Coils
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Place a reverse-biased flyback diode or TVS clamp directly across every relay coil, solenoid, or DC motor driver output. Unclamped inductive kickback spikes destroy switching transistors and reset nearby microcontrollers.
Source Context: Control board switching 12V solenoid valves directly via low-side MOSFETs without diodes
Evidence: Turning valves off produced recurring voltage spikes and brownout resets; adding flyback diodes eliminated inductive transients cleanly.
