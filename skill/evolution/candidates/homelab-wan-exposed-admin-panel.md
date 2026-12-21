# Candidate: Homelab Routers Expose Admin Dashboards Directly on WAN Interface
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Bind router, hypervisor, and NAS management interfaces strictly to isolated internal LAN or VPN subnets and disable remote WAN admin access. Exposing administration ports publicly invites automated credential stuffing and firmware exploit scans within minutes.
Source Context: Self-hosted home network forwarding management web ports directly through the edge gateway
Evidence: Access logs recorded thousands of automated login probes shortly after port forwarding went live; restricting admin panels behind a WireGuard VPN eliminated external probe exposure.
