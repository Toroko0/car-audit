# Candidate: IoT Device Hardcoded TLS Root Cert Expiry
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Pinning a single short-lived leaf TLS certificate inside device firmware bricks fleet connectivity the day that server certificate rotates; trust a root CA bundle with dual-root rotation support and OTA certificate update hooks.
Source Context: Field sensor fleet TLS provisioning design
Evidence: Remote telemetry units dropped offline simultaneously during routine certificate renewal until pinned leaf certs were replaced with root bundles.
