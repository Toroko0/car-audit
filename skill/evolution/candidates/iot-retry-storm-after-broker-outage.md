# Candidate: IoT Retry Storm After Broker Outage
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Configuring thousands of field sensors to reconnect on a fixed interval immediately after an MQTT broker restart triggers a thundering-herd storm that knocks the broker offline again; apply exponential backoff with randomized jitter on reconnects.
Source Context: Large-scale IoT telemetry fleet broker client
Evidence: Following a routine broker bounce, simultaneous reconnect bursts saturated TLS handshakes and delayed recovery by twenty minutes.
