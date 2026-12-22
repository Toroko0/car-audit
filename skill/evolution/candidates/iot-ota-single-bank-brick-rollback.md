# Candidate: Unverified Over-the-Air Firmware Updates Brick Remote IoT Nodes
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Flashing a single active partition over the air without dual-bank A/B slots and boot-health rollback turns a dropped packet or bad config into a permanently bricked field unit. Use signed dual-bank updates with automatic watchdog rollback if the new image fails self-test.
Source Context: fleet IoT over-the-air firmware management
Evidence: Single-bank field upgrades left remote sensors unreachable after power loss mid-write until dual-bank rollback was added.
