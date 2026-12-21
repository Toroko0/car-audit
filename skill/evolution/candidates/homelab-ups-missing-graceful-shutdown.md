# Candidate: Homelab Servers Lack Automated UPS Graceful Shutdown Scripts
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Pair homelab storage arrays and hypervisors with a USB-monitored uninterruptible power supply configured to trigger graceful shutdown at 25 to 30 percent remaining battery. Hard power cuts mid-write corrupt RAID metadata and VM disk images.
Source Context: Home NAS server running on utility power with an unmonitored battery backup unit
Evidence: An extended grid outage drained the UPS completely and forced dirty filesystem checks on reboot; installing NUT shutdown hooks protected storage cleanly.
