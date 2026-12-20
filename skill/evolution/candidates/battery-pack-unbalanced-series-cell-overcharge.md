# Candidate: Unmonitored Battery Cell Imbalance Causes Pack Thermal Runaway
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Charging multi-cell series lithium packs without per-cell voltage monitoring and balancing allows one weak cell to overcharge even when total pack voltage appears nominal. Include individual cell-sense taps and hardware overvoltage cutoffs in the battery management circuit.
Source Context: Portable robotics multi-cell lithium battery pack power tree
Evidence: Total pack voltage stays within spec while one aging cell climbs past safe cutoff thresholds during fast charging cycles.
