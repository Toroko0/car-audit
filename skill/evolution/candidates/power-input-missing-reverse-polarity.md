# Candidate: Barrel Jack Input Without Reverse-Polarity Protection
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When external DC adapters plug into boards lacking reverse-polarity guards, one mismatched center-negative brick kills sensitive silicon instantly; add a low-drop P-channel MOSFET or Schottky protection stage right at the input jack.
Source Context: Bench prototype damaged during field demo using a borrowed generic wall adapter
Evidence: Adding reverse-polarity protection prevented board loss across intentional swapped-lead tests.
