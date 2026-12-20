# Candidate: IoT Telemetry Devices Buffering Nothing Across Cellular Outages
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Streaming sensor readings directly over MQTT or HTTP with zero local ring buffer silently loses critical field telemetry whenever cellular towers drop temporarily. Persist timestamped batches to non-volatile flash ring buffers with backoff replay once connectivity returns.
Source Context: remote iot sensor telemetry buffering
Evidence: Field outages leave permanent unrecoverable gaps in time-series logs when devices discard unsent packets.
