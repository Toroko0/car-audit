# Candidate: Exposed Connector Pins Missing TVS ESD Protection
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Routing external USB, UART, or tactile switch traces directly to microcontroller pins without TVS ESD diodes leaves hardware vulnerable to static discharge latch-up. Place low-capacitance TVS protection arrays immediately at every external connector.
Source Context: Consumer electronics PCB design
Evidence: Fielded boards suffer dead GPIO pins after dry-weather handling when ESD diodes are omitted
