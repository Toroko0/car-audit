# Candidate: Homelab VLAN Default Route Isolation Gap
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Separating smart-home IoT devices onto a dedicated VLAN without blocking inter-VLAN initiation back to the primary LAN leaves local servers exposed to lateral traffic; permit established return traffic while dropping new IoT-to-LAN connections.
Source Context: Local network firewall segmentation setup
Evidence: Devices on the guest IoT subnet could still reach internal management interfaces because only DHCP scopes were separated.
