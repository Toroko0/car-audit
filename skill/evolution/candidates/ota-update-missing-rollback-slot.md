# Candidate: Single-Slot OTA Updates Brick Devices on Interrupted Flash
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: For remote IoT deployments, use dual-bank A-B firmware partitions with a bootloader trial-boot counter and automatic rollback. In-place single-slot flashing leaves devices unrecoverable if power drops or a corrupt image boots without verifying network connectivity.
Source Context: Field-deployed sensor fleet executing wireless firmware upgrades over intermittent links
Evidence: A power brownout mid-transfer corrupted the sole firmware bank and forced manual bench recovery; migrating to dual-bank staging with a health-confirm commit prevented field bricking on subsequent rollouts.
