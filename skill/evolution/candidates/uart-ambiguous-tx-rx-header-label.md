# Candidate: Unlabeled UART TX and RX Cross-Over on Headers
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When PCB silkscreen labels serial pins without indicating direction relative to the board, bring-up technicians regularly swap TX and RX wires; label arrows alongside pin names showing outbound and inbound flow.
Source Context: Hardware bring-up bench wasting time debugging silent serial logs on a new board revision
Evidence: Adding directional silkscreen arrows ended repeated header wiring mistakes on subsequent batches.
