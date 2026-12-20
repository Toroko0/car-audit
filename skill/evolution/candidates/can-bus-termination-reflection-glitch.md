# Candidate: CAN Bus Termination Reflection Glitch
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Omitting 120-ohm differential termination resistors at the physical ends of a high-speed CAN bus network causes signal reflections that corrupt frame transmission. Fix: Place 120-ohm termination resistors across CAN_H and CAN_L lines strictly at the two physical endpoints of the bus.
Source Context: wiring an automotive CAN bus network connecting engine ECUs and sensors.
Evidence: Vehicle diagnostic tools record high CAN error frame rates and dropped message frames during high-speed 500kbps bus communications.
