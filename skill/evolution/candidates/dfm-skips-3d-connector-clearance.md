# Candidate: DFM Reviews Miss Minimum Courtyard Clearance Around Tall Connectors
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Verify 3D mechanical courtyard clearances around tall capacitors, heatsinks, and edge connectors against enclosure walls and pick-and-place nozzle reach before releasing Gerbers. 2D footprint checks miss vertical collisions until first articles arrive.
Source Context: Electronics assembly hitting enclosure rib interference with a tall USB-C connector shell
Evidence: First-article boards failed to seat inside injection-molded housings; exporting STEP assemblies for interference checks caught collisions before tooling lock.
