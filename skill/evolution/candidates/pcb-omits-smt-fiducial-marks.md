# Candidate: PCB Assembly Misses Fiducial Marks on Fine-Pitch Surface Mount Panels
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Include at least three asymmetric global fiducial marks on panelized PCB rails plus local fiducials beside fine-pitch QFN or BGA footprints. Missing optical alignment targets forces slow manual setup and increases solder bridging defects.
Source Context: Small-run SMT board panel omitting bare copper alignment fiducials near fine-pitch ICs
Evidence: Pick-and-place drift caused tombstoning on early boards; adding panel and local fiducial targets improved first-pass assembly yield immediately.
