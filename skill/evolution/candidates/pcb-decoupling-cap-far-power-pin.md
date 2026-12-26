# Candidate: Decoupling Capacitor Far From IC Power Pin
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When placing bypass capacitors far from an IC power and ground pin pair, trace inductance defeats high-frequency decoupling; place the smallest ceramic cap directly adjacent to the pins with short wide vias to the ground plane.
Source Context: High-speed microcontroller board layout review experiencing brownout resets during switching transients
Evidence: Supply rail dipped during IO burst until the 100nF bypass capacitor was moved within 2mm of the supply pin.
