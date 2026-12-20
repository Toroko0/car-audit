# Candidate: IoT Devices Sharing Static Default Factory Credentials
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Shipping connected hardware fleets with one shared hardcoded password or symmetric key lets compromise of a single unit expose every deployed device over the network. Provision unique per-device certificates during manufacturing and rotate credentials via authenticated OTA channels.
Source Context: fleet-scale iot device security provisioning
Evidence: Extracted firmware from a single consumer unit reveals shared credentials valid across unrelated deployed devices.
