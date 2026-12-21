# Candidate: Homelab Local DNS Uses Single Unredundant Pi-Hole Blocking Household
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Deploy paired local DNS resolvers across independent hardware nodes or UPS-backed hosts before pointing router DHCP scopes to self-hosted blockers. A single offline resolver cuts internet access for the entire home during routine reboots.
Source Context: Home network assigning one Raspberry Pi DNS server inside primary DHCP leases
Evidence: A routine SD-card update left every household device unable to resolve domains; adding a secondary resolver eliminated single-node outages.
