# Candidate: Single-Bank OTA Firmware Update Bricks on Brownout
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Overwriting the active firmware image in place during over-the-air updates leaves devices unbootable if power drops or flash write fails mid-transfer. Use dual-bank A/B partitions with atomic bootloader swap and automatic rollback when the new image fails its self-test.
Source Context: field-deployed microcontroller fleet updates
Evidence: Devices losing supply voltage during single-partition flash erase fail to reboot until physically reflashed over debug pins.
