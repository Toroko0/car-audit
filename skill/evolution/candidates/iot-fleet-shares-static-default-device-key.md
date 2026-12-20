# Candidate: IoT Field Devices Share Static Factory Default Pairing Key
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Flashing identical pre-shared TLS or MQTT credentials across all shipped IoT units allows a single extracted device key to impersonate or intercept the entire fleet. Provision unique per-device certificates during manufacturing and enforce revocation support in the broker.
Source Context: Connected IoT fleet provisioning and certificate lifecycle audit
Evidence: Extracting credentials from one decommissioned sensor exposes authentication tokens valid across every deployed unit.
