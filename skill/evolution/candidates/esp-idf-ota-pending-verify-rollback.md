# Candidate: OTA Images in Pending-Verify State Roll Back Without Confirmation
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: With bootloader application rollback enabled, run boot self-tests whenever the running partition state is `ESP_OTA_IMG_PENDING_VERIFY` and call `esp_ota_mark_app_valid_cancel_rollback()` only after critical checks pass; omitting confirmation causes silent rollback on the next reboot or power loss.
Source Context: Dual-partition embedded device OTA firmware update flow
Evidence: Devices rebooting before calling `esp_ota_mark_app_valid_cancel_rollback()` revert to the previous partition even after a healthy initial boot.
