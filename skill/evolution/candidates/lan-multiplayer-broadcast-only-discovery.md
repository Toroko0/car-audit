# Candidate: LAN Multiplayer Hardcoding Broadcast Only Discovery
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Discovering local lobbies exclusively via UDP broadcast breaks on isolated guest Wi-Fi and bridged VLANs where broadcast packets are dropped. Always expose a manual host IP and port connect box alongside auto-scan.
Source Context: Local network multiplayer lobby discovery
Evidence: Friends on the same building Wi-Fi cannot see each other's hosted games in the lobby browser.
