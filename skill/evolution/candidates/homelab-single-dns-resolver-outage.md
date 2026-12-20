# Candidate: Homelab Local DNS Uses Single Unreplicated Pi-hole Node
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Pointing every household DHCP client exclusively at one single-board DNS resolver knocks out internet name resolution across the entire network during routine reboots or SD-card failures. Deploy redundant secondary local DNS resolvers with synchronized blocklists and DHCP option updates.
Source Context: Local home network DNS and DHCP resilience architecture
Evidence: A routine OS update reboot on the sole DNS appliance breaks browsing across all household devices simultaneously.
