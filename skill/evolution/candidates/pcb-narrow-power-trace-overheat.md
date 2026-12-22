# Candidate: Undersized PCB Trace Widths Overheat Under Continuous Peak Current
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing multi-ampere motor or heater rails on default narrow signal traces causes excessive resistive voltage drop and delamination heat rise during sustained loads. Calculate minimum copper trace width and weight from IPC-2152 thermal rise tables with generous margin for enclosed housings.
Source Context: power electronics PCB layout
Evidence: Narrow internal power traces experienced severe localized temperature spikes during continuous full-load bench burn-in testing.
