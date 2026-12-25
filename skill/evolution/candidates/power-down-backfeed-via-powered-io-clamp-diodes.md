# Candidate: Unsequenced Power-Down Backfeeds Dead Rail Through IO Clamps

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Dropping a core logic rail before disabling external interface buffers lets high peripheral signals forward-bias ESD clamp diodes, latching dead rails at partial voltage and corrupting brownout resets. Enforce reverse power-down sequencing or add isolated buffers.
Source Context: Multi-rail embedded PCB power sequencing and brownout recovery review
Evidence: Hardware reliability design guides require verifying both power-up and power-down rail discharge paths
