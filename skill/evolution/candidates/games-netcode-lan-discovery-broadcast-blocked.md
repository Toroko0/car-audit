# Candidate: LAN Lobby Discovery Failing Without Direct IP Join
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Relying exclusively on UDP broadcast packets for LAN game discovery fails across segmented Wi-Fi guest networks, VLANs, and virtual LAN tunnels. Always include a manual direct IP-and-port join option alongside automatic broadcast discovery.
Source Context: Local multiplayer and LAN lobby networking
Evidence: Players on separate subnets cannot see hosted LAN games when routers drop broadcast frames
