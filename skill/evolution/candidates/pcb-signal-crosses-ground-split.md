# Candidate: PCB Ground Planes Split Under High-Speed Signals Causing EMI
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Route high-speed clocks, SPI, and differential pairs continuously over an unbroken solid reference ground plane rather than crossing plane splits. Interrupted return paths widen loop areas and trigger radiated EMI failures.
Source Context: Mixed-signal controller board routing clock traces across separated analog-digital ground cuts
Evidence: Pre-compliance scans flagged excessive clock harmonics until stitching ground planes continuously reduced radiated emissions sharply.
