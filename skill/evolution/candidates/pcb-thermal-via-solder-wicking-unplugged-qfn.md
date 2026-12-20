# Candidate: Open Thermal Vias Inside QFN Exposed Pad Cause Solder Wicking Voids
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Placing open, untented thermal vias directly inside a QFN exposed center pad wicks molten solder to the reverse side during reflow, creating thermal voids and weak joints. Specify filled-and-capped (VIPPO) or tented micro-vias and verify solder coverage with X-ray inspection.
Source Context: High-power DC-DC regulator PCB assembly using QFN packages
Evidence: Reflowed boards show solder beads on the bottom layer and elevated junction temperatures from under-filled center ground pads.
