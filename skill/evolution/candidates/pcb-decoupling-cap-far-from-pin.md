# Candidate: Bypass Capacitor Placed Far From IC Power Pin
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Grouping decoupling capacitors conveniently in a board corner instead of right at each IC supply pin introduces parasitic inductance that fails to suppress switching transients. Place bypass caps closest to power pins first.
Source Context: High-speed PCB layout review checklist
Evidence: Microcontroller resets sporadically under RF transmit bursts despite ample total board capacitance.
