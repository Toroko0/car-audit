# Candidate: Unmanaged Battery Backup Allowing Hard Power-Off Corruption

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: When a homelab server plugs into a battery backup for power only without connecting the shutdown signaling cable, extended outages drain the battery to zero and abruptly cut disk power. Connect the management link and configure automated graceful shutdown well before low-battery cutoff.
Source Context: Home lab server rack running local storage arrays during seasonal utility outages
Evidence: Abrupt power loss during active writes increases filesystem corruption and rebuild failure risk.
