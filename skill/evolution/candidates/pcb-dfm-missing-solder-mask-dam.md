# Candidate: PCB DFM Missing Solder Mask Dam
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Designing fine-pitch IC footprints below the fabricator's minimum solder mask dam width invites solder bridges during reflow assembly. Verify mask expansion rules against the fab house DFM spec before release.
Source Context: Printed circuit board manufacturing handoff
Evidence: First production batch shows shorts between adjacent microcontroller pins after reflow.
