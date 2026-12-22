# Candidate: BOM Single-Package Footprints Unverified
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Ordering alternate pin-compatible parts on a BOM without checking package suffix height and thermal pad dimensions causes pick-and-place collisions or solder bridges during assembly; verify exact mechanical drawings before approving substitutions.
Source Context: Surface-mount manufacturing BOM release check
Evidence: A substitute voltage regulator shared identical pinout but used a taller package that fouled the enclosure lid during pilot assembly.
