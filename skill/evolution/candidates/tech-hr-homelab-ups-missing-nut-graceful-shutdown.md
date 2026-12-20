# Candidate: Homelab UPS Lacking Automated Graceful Shutdown
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: When a NAS or hypervisor connects to a UPS battery without USB/SNMP shutdown triggers via NUT, extended grid outages drain the battery and cause dirty filesystem power-offs; configure automated low-battery shutdown thresholds.
Source Context: Homelab power resilience audit
Evidence: A prolonged outage exhausted UPS runtime and corrupted unmounted ZFS pool metadata.
