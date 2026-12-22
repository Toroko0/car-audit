# Candidate: PCB Ground Plane Split Return Loop
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing high-speed signal traces directly across splits in the underlying reference ground plane forces return currents on long detours, causing EMI radiation and ringing; keep reference planes continuous beneath fast signals or stitch planes closely.
Source Context: Mixed-signal PCB layout EMI review
Evidence: Pre-compliance scans revealed sharp radiated spikes until a high-speed clock trace was rerouted off a ground split.
