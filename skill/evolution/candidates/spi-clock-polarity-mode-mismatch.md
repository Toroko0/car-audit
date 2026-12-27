# Candidate: SPI Clock Polarity Mismatch on Sensor Bring-Up
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When initializing SPI peripherals without verifying exact CPOL and CPHA mode against the sensor timing diagram, returned bytes shift by one bit intermittently; confirm clock idle edge on a logic analyzer during bring-up.
Source Context: Firmware integration reading unstable register IDs from a new inertial sensor chip
Evidence: Switching from mode 0 to mode 3 aligned sampled bits cleanly and produced exact chip IDs.
