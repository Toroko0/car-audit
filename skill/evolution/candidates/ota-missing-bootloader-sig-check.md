# Candidate: OTA Updates Skip Cryptographic Signature Verification Before Flashing
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Enforce cryptographic firmware signature verification inside the immutable bootloader before booting any downloaded OTA image. Unverified binaries allow compromised update servers or local tampering to install persistent malicious firmware.
Source Context: Connected appliance fetching firmware updates solely over HTTPS without image signing
Evidence: Security review flagged unsigned flash writes vulnerable to update-mirror compromise; adding Ed25519 signature verification in bootloader closed the risk cleanly.
