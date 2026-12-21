# Candidate: IoT Devices Hardcode Static Cloud Endpoints Without DNS Indirection
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Point embedded IoT firmware at versioned DNS hostnames rather than hardcoded raw IP addresses inside flash memory. Hardcoded IPs permanently strand deployed fleets whenever cloud load balancers or regions rotate.
Source Context: Remote environmental sensors shipping with literal IPv4 telemetry targets
Evidence: A cloud provider gateway migration severed telemetry for legacy units; migrating to DNS endpoints preserved fleet reachability smoothly.
