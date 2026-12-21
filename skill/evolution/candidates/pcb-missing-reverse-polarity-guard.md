# Candidate: PCB Designs Omit Reverse-Polarity Protection on External Power Jacks
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Place a reverse-polarity protection diode or P-channel MOSFET on every externally accessible DC barrel or terminal power input. Even a brief accidental swap of positive and negative leads destroys downstream regulators and microcontrollers instantly.
Source Context: Benchtop hardware controller powered by field-replaceable 12V wall adapters
Evidence: Early field units failed immediately when a user attached a center-negative adapter; adding a low-loss MOSFET polarity guard prevented damage during reverse-connection tests.
