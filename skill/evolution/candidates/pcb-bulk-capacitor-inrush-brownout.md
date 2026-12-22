# Candidate: Oversized Bulk Capacitance Triggers Upstream Supply Brownout
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Placing large low-ESR bulk capacitors directly across an unprotected power rail creates high inrush currents on hot-plug that trip upstream overcurrent protection or sag shared rails. Add soft-start load switches, NTC thermistors, or hot-swap current limiters to cap peak charging current.
Source Context: multi-board PCB power distribution design
Evidence: Hot-plugging a daughterboard with large input capacitance momentarily dipped the shared 5V bus and reset adjacent microcontrollers.
