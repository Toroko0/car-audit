---
id: technology/hardware-and-robotics/homelab-and-local-networking
pillar: technology
subdomain: hardware-and-robotics
tags: [homelab, networking, vlans, backups, ups]
---
# Domain Playbook: Homelab and Local Networking

*Covers: VLAN segmentation, DHCP/DNS redundancy, firewall rules, UPS graceful shutdown, ZFS/RAID vs 3-2-1 backups, and remote access.*

## Map
- **Physical & L2/L3 Topology**: Map ISP WAN -> router/firewall -> managed switches (trunk vs access ports) -> APs -> NAS/hypervisors -> IoT/guest VLANs.
- **Identity, DNS & DHCP Plane**: Trace static leases, DHCP scopes, internal DNS split-horizon, and secondary resolver failover.
- **Storage & Backup Topology**: Distinguish RAID/ZFS parity (availability) from 3-2-1-1-0 backups (3 copies, 2 media, 1 offsite, 1 immutable/offline, 0 errors).
- **Power & Thermal Envelope**: Audit UPS VA/Watt capacity, runtime curves, NUT graceful shutdown hooks, and rack/closet airflow.
- **Remote Access & Exposure**: Verify WireGuard/Tailscale VPN vs reverse proxy exposure, MFA, and zero-trust IoT isolation.

## Simulate
- **UPS Runtime & Shutdown Margin**: Sum peak VA/Watts across router, switch, NAS, and server; verify UPS handles >= 15 min at 50% load and NUT triggers clean shutdown at >= 30% battery remaining (before disk cache loss).
- **DNS/Router Single-Node Failure**: Unplug primary Pi-hole/AdGuard or reboot hypervisor; confirm LAN clients still resolve DNS via secondary resolver and reach gateway cleanly.
- **Restore Drill (Not Just Backup Logs)**: Restore a 10GB VM/DB snapshot from offsite/cold backup onto scratch host and verify checksum/boot; unverified backups have ~30% silent failure rate.
- **VLAN Isolation & Leak Probe**: From untrusted IoT VLAN, scan/ping NAS management UI, IPMI/iDRAC, and LAN subnets; require `DROP` on all management/LAN ports.
- **ZFS/RAID Rebuild Math**: On multi-TB HDD array, verify scrub schedule (monthly) and check URE/rebuild window risk (prefer RAIDZ2/mirrors over giant RAID5 on > 8TB drives).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Single local DNS VM on NAS | Rebooting NAS for maintenance kills DNS for entire home/lab | Cannot reach router/Proxmox UI by hostname to finish maintenance |
| RAID marketed as backup | `rm -rf` or ransomware hits ZFS pool | Parity faithfully mirrors deletion across all drives instantaneously |
| Management IPMI on untagged LAN | iDRAC/Proxmox/router admin exposed to Wi-Fi/IoT VLAN | Compromised smart bulb pivots directly to hypervisor root |
| Untested offsite sync | Nightly backup job reports "0 errors" on empty/corrupt volume | Discovered only after primary NVMe array dies |
| Overlapping Docker/LAN subnets | Docker bridge picks `172.17.0.0/16` or `192.168.1.0/24` | VPN/site-to-site routing breaks unpredictably across hosts |
| Exposed SSH/ports without key/MFA | Port 22/3389 forwarded directly on WAN | Automated credential-stuffing bots compromise host within hours |

## Edge Cases
- **Out-of-band lockout**: Applying bad firewall/VLAN trunk rule over SSH locks out admin port; verify console/emergency management port or rollback timer (`commit-confirm`).
- **UPS battery sulfation after 3 years**: Dashboard says 100% charge, but actual power outage drops voltage in 45 seconds mid-parity write.
- **Split-brain DHCP server**: Plugging an old router or misconfigured lab VM with DHCP enabled hijacks LAN leases.
- **Double-NAT / CGNAT surprise**: ISP uses CGNAT, breaking inbound WireGuard port-forwarding unless using outbound relay/IPv6.

## Personas
- **Power-Outage Midnight Tester**: Cuts breaker for 20 minutes to see if NAS scrubs cleanly, NUT shuts down in order, and Wake-on-LAN/auto-power-on recovers cleanly.
- **IoT Lateral-Movement Attacker**: Scans internal management ports (`22, 443, 8006, 623`) from guest/smart-TV Wi-Fi.
- **Drive-Failure Restorer**: Pulls a backup drive and runs an actual scratch restore to prove RPO/RTO targets.
- **Trunk-Port Fat-Finger Admin**: Tests whether a bad switch VLAN edit has an out-of-band serial/untagged recovery port.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
