# Candidate: IoT OTA Update Missing AB Rollback
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Writing over-the-air firmware updates in place onto the active flash slot bricks field devices if power drops or boot fails mid-update; maintain dual A-B image slots with atomic swap and automatic rollback if the new image fails health checks.
Source Context: Field-deployed sensor fleet firmware updater
Evidence: A brownout during an in-place flash erase left remote nodes stuck in bootloader recovery mode requiring manual site visits.
