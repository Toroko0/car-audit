# Candidate: Hardcoded Localhost IP Addresses Break Homelab Services After DHCP Lease
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Pointing reverse proxies or monitoring dashboards directly at dynamic DHCP IP addresses drops connectivity silently whenever routers reboot or leases expire. Assign static DHCP reservations keyed by MAC address and reference internal hostnames via local DNS records.
Source Context: homelab networking and self-hosting
Evidence: Router restarts reassigned dynamic container IPs and broke reverse-proxy upstreams until DHCP reservations were configured.
