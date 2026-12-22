# Candidate: Default Unencrypted MQTT Brokers Expose IoT Telemetry on Shared LANs
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Deploying smart sensors publishing to anonymous plaintext MQTT port 1883 lets any host on the local network sniff telemetry or inject spoofed actuator commands. Enable TLS on port 8883 with unique per-device client credentials and topic-scoped ACL rules.
Source Context: IoT messaging security configuration
Evidence: Plaintext brokers allowed unauthenticated local clients to subscribe to wildcard sensor topics and publish control commands.
