# Candidate: Hardcoded Leaf TLS Pinning Bricking IoT Fleet
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Hardcoding a short-lived leaf or intermediate TLS certificate in embedded flash without an OTA trust-store update path severs cloud connectivity upon certificate rotation. Pin a long-lived root CA bundle and include trust-store updates in OTA payloads.
Source Context: Embedded IoT TLS fleet management
Evidence: Entire device fleets lose MQTT connectivity simultaneously when cloud endpoints rotate intermediate certificates
