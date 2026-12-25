# Candidate: Unused Microcontroller Pins Defaulting to Floating Inputs

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When unused microcontroller pins are left as floating digital inputs after reset, stray electromagnetic fields drive input buffers into shoot-through current and raise standby heat. Configure unused pins as internal pull-up, pull-down, or driven low outputs in board bring-up firmware and layout notes.
Source Context: embedded circuit board power bring-up audit
Evidence: Low-power embedded design verification notes consistently record elevated quiescent current from floating digital input buffers during thermal soak tests.
