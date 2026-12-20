# Candidate: Hardware BOM Specifying Single-Source IC Without Alternates
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: When a bill of materials lists a single manufacturer part number for key power or MCU components without pre-qualified pin-compatible alternates, a supplier stockout halts PCB assembly; qualify at least two drop-in alternates before DFM freeze.
Source Context: Hardware DFM BOM review
Evidence: Assembly runs stalled for 12 weeks when a single-sourced voltage regulator went out of stock.
