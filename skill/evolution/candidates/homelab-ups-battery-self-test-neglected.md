# Candidate: Homelab UPS Battery Self-Test Neglected
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Running a homelab server rack on an unmonitored UPS lets aged lead-acid batteries fail silently until the first real blackout drops storage pools abruptly; schedule quarterly runtime self-tests and configure automated shutdown alerts.
Source Context: Home server rack power backup setup
Evidence: A brief grid blink powered off the NAS immediately because aged UPS cells failed to hold load for ten seconds.
