# Candidate: Leaving Voltage Regulator Enable Pin Floating By Default

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Leaving an unused regulator enable or mode-select pin unconnected lets stray board noise toggle power rails unpredictably during boot or thermal stress. Tie every unused enable and configuration input explicitly to ground or a defined logic rail through an appropriate pull resistor per the datasheet.
Source Context: Embedded hardware schematic review for multi-rail printed circuit board power design
Evidence: Hardware reliability guidelines warn that floating CMOS control inputs can oscillate, increasing power draw and causing intermittent reset faults.
