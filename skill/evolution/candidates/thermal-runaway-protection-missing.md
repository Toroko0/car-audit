# Candidate: Thermal Runaway Protection Missing
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Operating high-draw heating elements without active firmware thermal runaway protection causes fire hazards if the thermistor dislodges. Fix: Enable thermal runaway detection in controller firmware to cut heater power if temperature fails to respond to input.
Source Context: configuring 3D printer mainboard firmware for high-temperature material extrusion.
Evidence: A loose thermistor causes the heater cartridge to continuously draw 100% power, melting the aluminum heater block.
