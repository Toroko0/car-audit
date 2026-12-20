# Candidate: PCB Differential Pair Traces Missing Length Matching
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing high-speed USB, Ethernet, or MIPI differential pairs with mismatched trace lengths introduces intra-pair skew that degrades signal integrity and raises radiated EMI failures during compliance testing. Add serpentine length-matching tuning within specified mil tolerances alongside continuous ground reference planes.
Source Context: high-speed pcb differential routing
Evidence: Unmatched differential lanes fail eye-diagram margin and trigger intermittent link drops at full speed.
