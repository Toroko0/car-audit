# Candidate: Inadequate Thermal Via Stitching Under Power Regulators Causes Shutdown
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Placing a switching regulator thermal pad on a bare surface copper patch with zero stitched vias to inner ground planes traps heat locally and triggers premature thermal shutdown under continuous load. Place an array of small filled or tented thermal vias beneath exposed pads tied to continuous internal copper pours.
Source Context: high-density PCB thermal layout
Evidence: Adding a stitched ground-via matrix under a buck converter pad lowered peak operating temperature noticeably under full current draw.
