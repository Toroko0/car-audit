# Candidate: Ground Loop Antenna Effect
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Creating multiple ground paths across mixed-signal PCBs creates a loop antenna that induces severe noise in analog ADC readings. Fix: Star-ground analog and digital planes at a single low-impedance point or isolate sensitive signals using optocouplers.
Source Context: routing ground traces on a custom microcontroller audio processing board.
Evidence: ADC readings fluctuate randomly by 5% whenever the onboard wireless transmitter fires, introducing background hum.
