# Candidate: Production PCB Omitting Bring-Up Test Points
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Removing accessible test pads for main voltage rails, reset, and serial debug pins complicates automated bed-of-nails testing and board diagnostics. Reserve labeled test points before final layout lock.
Source Context: PCB design for testability checklist
Evidence: Technicians spend extra minutes probing fine-pitch IC legs to verify basic boot rails.
