# Candidate: OTA Firmware Update Overwriting Single Boot Slot
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: When an embedded device writes OTA firmware updates in-place over the active boot partition without A/B slots and a watchdog-verified rollback flag, power loss bricks deployed units; use dual-bank A/B partitions with automatic boot-health fallback.
Source Context: IoT fleet firmware review
Evidence: Brownouts during field OTA updates permanently bricked devices lacking dual-slot recovery.
