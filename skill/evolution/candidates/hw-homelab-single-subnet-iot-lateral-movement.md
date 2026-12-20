# Candidate: Flat LAN Subnet Exposing NAS to Compromised IoT
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Placing consumer IoT devices on the same flat subnet as personal workstations and NAS servers allows compromised device firmware to probe internal services laterally. Isolate IoT devices on a dedicated VLAN with firewall rules blocking unsolicited LAN traffic.
Source Context: Homelab and small-office network segmentation
Evidence: Compromised smart devices scan local SMB and SSH ports when no VLAN firewall boundary separates them
