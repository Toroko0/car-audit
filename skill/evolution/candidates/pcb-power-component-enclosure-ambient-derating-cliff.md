# Candidate: Ignoring Enclosure Ambient Rise Exceeds Thermal Ratings

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Evaluating power regulators strictly against room-temperature bench ratings ignores internal heat buildup inside sealed enclosures, pushing junction temperatures past safe limits under continuous load. Derate current capacity against worst-case internal ambient temperature and validate with enclosed soak testing.
Source Context: Hardware team qualifying a fanless power supply board inside a sealed plastic enclosure
Evidence: Thermal reliability standards show internal enclosure temperature rise significantly reduces safe component dissipation margins.
