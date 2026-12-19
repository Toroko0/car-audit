# Candidate: Single-Source Components Without Qualified Alternates
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Specifying single-source components in a production BOM without qualified drop-in alternates halts PCB assembly when lead times spike or parts go obsolete. Qualify at least two pin-compatible alternates for critical parts before DFM freeze.
Source Context: Hardware manufacturing bill of materials review
Evidence: Production runs stall for weeks when a single-source regulator or connector enters allocation without an approved substitute
