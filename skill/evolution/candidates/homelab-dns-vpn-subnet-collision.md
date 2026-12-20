# Candidate: Homelab Local DNS Split-Horizon Breakage on VPN Roaming
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Hardcoding RFC 1918 LAN IP addresses into internal DNS records without split-horizon forwarding or VPN DNS push routes causes remote devices to time out or hit unrelated local hosts on public Wi-Fi. Serve private names over encrypted VPN DNS resolvers with non-overlapping home subnet ranges.
Source Context: homelab networking and remote vpn access
Evidence: Clients roaming outside the home LAN fail to resolve internal hostnames or collide with common default router subnets at hotels.
