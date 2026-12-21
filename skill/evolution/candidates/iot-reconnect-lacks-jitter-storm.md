# Candidate: IoT Fleets Rotate MQTT Credentials Simultaneously Causing Thundering Herd
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Stagger fleet-wide certificate rotations and reconnection backoffs with randomized jitter across IoT devices. Synchronized midnight expiry or fixed retry intervals saturate broker handshakes and keep devices offline in a self-inflicted storm.
Source Context: Remote sensor fleet configured with identical certificate expiry and five-second reconnect timers
Evidence: A brief broker restart triggered simultaneous TLS reconnect spikes that pinned CPU at 100 percent; adding exponential backoff with random jitter smoothed recovery cleanly.
