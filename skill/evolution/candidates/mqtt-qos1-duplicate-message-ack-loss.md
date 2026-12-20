# Candidate: MQTT QoS 1 Duplicate Message Ack Loss Redelivery

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Network latency spikes causing PUBACK packet loss during MQTT QoS 1 message transmission trigger automatic broker re-transmissions with DUP flag set; missing message deduplication handlers in client message processors causes duplicate state mutations. Enforce client-side packet identifier tracking with idempotent message processing.
Source Context: IoT realtime telemetry MQTT subscriber
Evidence: Database update counters increment twice when transient network loss delays PUBACK receipt beyond the broker retry window.
