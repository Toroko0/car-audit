# Candidate: Missing Thermal Vias Under Exposed QFN Ground Pad
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Omitting tented thermal vias beneath the exposed center pad of a QFN power regulator traps heat in the top copper layer and causes premature thermal shutdown under continuous load. Place an array of small vias stitched to an internal ground plane per package datasheet guidance.
Source Context: compact surface-mount power supply layout
Evidence: Switching regulator die temperature exceeds shutdown threshold well below rated current when the exposed pad lacks via stitching to inner copper planes.
