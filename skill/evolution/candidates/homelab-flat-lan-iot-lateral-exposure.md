# Candidate: Flat Homelab Subnets Expose Management Interfaces to Untrusted IoT
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Connecting cheap smart-home devices on the same flat LAN as NAS drives and hypervisor consoles allows one compromised appliance to scan and pivot across every host. Isolate IoT and guest devices onto dedicated VLANs with strict firewall rules blocking lateral initiation into trusted subnets.
Source Context: homelab and small-office network segmentation
Evidence: Segmenting smart appliances onto an isolated VLAN immediately blocked unauthorized broadcast discovery probes aimed at local admin dashboards.
