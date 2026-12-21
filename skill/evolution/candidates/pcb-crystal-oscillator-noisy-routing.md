# Candidate: PCB Crystal Oscillator Missing Ground Guard Ring
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Running high-speed switching traces beneath crystal pads injects jitter that disrupts PLL locks and fails tight USB timing specs. Isolate crystal nets with short traces and a clean local ground guard.
Source Context: Embedded PCB clock layout checklist
Evidence: Board fails USB enumeration intermittently only when PWM motor outputs activate.
