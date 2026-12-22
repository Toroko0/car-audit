# Candidate: Missing ESD Protection on Exposed User Connectors
Target: playbooks/technology/hardware-and-robotics/mechanical-and-robotics.md
Rule: When external ports or metal buttons route straight to microcontroller pins, everyday static shocks corrupt state or kill IO banks; place low-capacitance TVS diodes right beside the connector entry.
Source Context: Handheld hardware prototype resetting unexpectedly when users touched an exposed charging port
Evidence: Adding dedicated TVS arrays at the connector boundary prevented resets during static contact tests.
