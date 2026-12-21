# Candidate: Embedded Input Pin Left Floating Without Pull Resistor
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving unused or switch-driven MCU inputs floating lets static and board noise toggle logic states unpredictably and raise sleep current. Configure internal or external pull-up or pull-down resistors on every input.
Source Context: Microcontroller board bring-up firmware
Evidence: Device wakes randomly from deep sleep whenever a hand approaches the unshielded enclosure.
