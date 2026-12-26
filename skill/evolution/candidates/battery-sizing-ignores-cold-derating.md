# Candidate: Lithium Battery Rated Only at Room Temperature
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When sizing field battery packs from room-temperature curves alone, cold-weather internal resistance drops usable voltage below cutoff early; derate capacity against the lowest operating temperature expected in service.
Source Context: Outdoor telemetry unit rebooting repeatedly during winter nights despite showing partial charge
Evidence: Bench testing at 0C confirmed voltage sag triggered brownout shutdown at 40 percent nominal state.
