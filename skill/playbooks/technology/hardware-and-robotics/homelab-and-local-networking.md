---
id: technology/hardware-and-robotics/homelab-and-local-networking
pillar: technology
subdomain: hardware-and-robotics
tags: [homelab, networking, vlans, backups, ups]
file_types: ["*.yml", "*.yaml", "docker-compose*.yml", "*.conf", "*.nix", "*.tf"]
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

## Line-Level & Implementation Checks
- **Subnet & bridge CIDR collision check**: Verify Docker/K8s/VPN subnets (`bip`, `172.17.0.0/16`, WireGuard `AllowedIPs`) do not overlap physical LAN/VLAN CIDRs.
- **Firewall default-deny & management isolation**: Check IoT/guest VLAN rules explicitly `DROP` traffic to RFC1918 management ports (`22`, `443`, `8006`, `623`) before allowing WAN egress.
- **Compose & service restart/health policies**: Confirm critical infra containers set `restart: unless-stopped`, explicit `healthcheck:`, and non-`latest` pinned image tags.
- **UPS shutdown threshold ordering**: Verify NUT `upsmon.conf` / `upssched` triggers NAS/VM shutdown well before UPS battery exhaustion (`battery.charge.low >= 30`) and orders storage shutdown *after* compute guests.

## Verification Commands
- `docker compose config -q` — validates Compose YAML syntax, variable interpolation, and network definitions.
- `yamllint .` / `terraform validate` — verifies network/infra YAML and IaC configs before applying changes.
- `zfs status` / `nut-scanner` — verifies pool scrub health and UPS communication status on host.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Static Host IP Assigned Inside Active DHCP Pool Causes Collisions**: Configuring a static IP on a NAS or homelab server inside the router's active DHCP lease range causes intermittent IP conflicts when the router leases that same address to a new client. Reserve static IPs outside the DHCP pool or use DHCP static reservations.
- **Avoid .local for Unicast Homelab DNS Zones**: Use a dedicated subdomain of a registered domain or `.home.arpa` (RFC 8375) for internal unicast DNS rather than `.local`, because `.local` is reserved for multicast DNS (RFC 6762) and causes resolution timeouts on macOS and Linux clients.
- **Homelab Local DNS Split-Horizon Breakage on VPN Roaming**: Hardcoding RFC 1918 LAN IP addresses into internal DNS records without split-horizon forwarding or VPN DNS push routes causes remote devices to time out or hit unrelated local hosts on public Wi-Fi. Serve private names over encrypted VPN DNS resolvers with non-overlapping home subnet ranges.
- **mDNS Device Discovery Fails Across Segmented Homelab VLANs**: Isolating IoT devices on a separate VLAN from phones or Home Assistant without an mDNS reflector (`avahi-daemon` or router mDNS repeater) blocks `.local` multicast discovery (`224.0.0.251`). Enable an mDNS reflector across the target VLAN interfaces.
- **RAID-5 Array Fails During Multi-Terabyte Rebuild on URE**: Building a homelab NAS with single-parity RAID-5 across large (8+ TB) drives risks an unrecoverable read error (URE) on a second disk during a multi-day rebuild, losing the entire pool. Use dual-parity RAID-Z2/RAID-6 for multi-terabyte arrays.
- **Offload High-Write Workloads From Homelab SD Cards**: Move container databases, metrics stores, and verbose system logs off microSD cards onto SSD/NVMe storage or RAM-backed `tmpfs` (`log2ram`), because continuous random writes exhaust consumer flash cells and corrupt the root filesystem.
- **Homelab Public Domain Fails on LAN Without Split-Horizon DNS**: Accessing self-hosted services via their public domain (`nas.example.com`) from inside the LAN fails or routes slowly through the WAN interface when the router lacks hairpin NAT. Configure split-horizon DNS locally to resolve internal services directly to their LAN IPs.
- **Native VLAN Mismatch Across Switch Trunks Leaks Traffic**: Configuring different native (untagged) VLAN IDs on opposite ends of an 802.1Q trunk link between managed switches silently bridges two separate VLANs together, breaking isolation and causing spanning-tree errors. Explicitly match native VLANs or tag all traffic on trunks.
- **Unbounded ZFS ARC Cache OOMKills Co-Located Homelab VMs**: Running ZFS on a Proxmox or Linux hypervisor with default `zfs_arc_max` (50% of host RAM) alongside memory-hungry VMs causes sudden host OOMKills under heavy disk reads. Cap `zfs_arc_max` explicitly in `/etc/modprobe.d/zfs.conf`.
- **Flat LAN Subnet Exposing NAS to Compromised IoT**: Placing consumer IoT devices on the same flat subnet as personal workstations and NAS servers allows compromised device firmware to probe internal services laterally. Isolate IoT devices on a dedicated VLAN with firewall rules blocking unsolicited LAN traffic.
- **Homelab UPS Lacking Automated Graceful Shutdown**: When a NAS or hypervisor connects to a UPS battery without USB/SNMP shutdown triggers via NUT, extended grid outages drain the battery and cause dirty filesystem power-offs; configure automated low-battery shutdown thresholds.
- Assuming a rackmount UPS displaying one hundred percent charge will safely shut down hypervisors ignores degraded lead-acid batteries that collapse immediately under real transfer load. Run scheduled simulated power-loss tests semiannually and track battery replacement dates explicitly.
- Plugging both redundant server PSU inputs into two separate UPS units on the same wall branch circuit still drops both feeds on a single breaker trip. Route A and B power feeds to independent branch circuits or phases and verify failover load stays below breaker rating.
- Pointing reverse proxies or monitoring dashboards directly at dynamic DHCP IP addresses drops connectivity silently whenever routers reboot or leases expire. Assign static DHCP reservations keyed by MAC address and reference internal hostnames via local DNS records.
- Connecting cheap smart-home devices on the same flat LAN as NAS drives and hypervisor consoles allows one compromised appliance to scan and pivot across every host. Isolate IoT and guest devices onto dedicated VLANs with strict firewall rules blocking lateral initiation into trusted subnets.
- Enabling MTU 9000 jumbo frames on host NICs while leaving an intermediate switch trunk port at MTU 1500 lets small ICMP pings succeed while large TCP or storage packets drop silently. Audit end-to-end MTU across every switch hop and test with do-not-fragment large pings.
- Pointing every household DHCP client exclusively at one single-board DNS resolver knocks out internet name resolution across the entire network during routine reboots or SD-card failures. Deploy redundant secondary local DNS resolvers with synchronized blocklists and DHCP option updates.
- Deploy paired local DNS resolvers across independent hardware nodes or UPS-backed hosts before pointing router DHCP scopes to self-hosted blockers. A single offline resolver cuts internet access for the entire home during routine reboots.
- Running a homelab server rack on an unmonitored UPS lets aged lead-acid batteries fail silently until the first real blackout drops storage pools abruptly; schedule quarterly runtime self-tests and configure automated shutdown alerts.
- Pair homelab storage arrays and hypervisors with a USB-monitored uninterruptible power supply configured to trigger graceful shutdown at 25 to 30 percent remaining battery. Hard power cuts mid-write corrupt RAID metadata and VM disk images.
- Separating smart-home IoT devices onto a dedicated VLAN without blocking inter-VLAN initiation back to the primary LAN leaves local servers exposed to lateral traffic; permit established return traffic while dropping new IoT-to-LAN connections.
- Bind router, hypervisor, and NAS management interfaces strictly to isolated internal LAN or VPN subnets and disable remote WAN admin access. Exposing administration ports publicly invites automated credential stuffing and firmware exploit scans within minutes.
- Applying stateful firewall or VLAN trunk changes remotely without a timed rollback window locks out SSH and web management on a single typo. Stage rule changes under a confirm-commit timer so connectivity reverts automatically if management ping fails.
- When a homelab server plugs into a battery backup for power only without connecting the shutdown signaling cable, extended outages drain the battery to zero and abruptly cut disk power. Connect the management link and configure automated graceful shutdown well before low-battery cutoff.
- Assigning seven-day lease durations on a compact guest or smart-device subnet containing fewer than fifty usable addresses exhausts available leases when ephemeral devices reconnect frequently. Use a wider prefix or shorten lease durations to two hours on high-churn VLANs.
