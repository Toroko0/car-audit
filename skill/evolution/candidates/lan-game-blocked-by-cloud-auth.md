# Candidate: LAN Multiplayer Builds Hardcode Public Auth Checks Blocking Offline Play
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Provide a direct local-IP host-and-join mode that skips mandatory cloud matchmaking heartbeats during local LAN events. Cloud auth dependencies kill tournament matches whenever venue internet drops.
Source Context: Competitive arena game failing local booth matches during a brief venue ISP outage
Evidence: Adding a local LAN discovery fallback kept tournament brackets moving seamlessly offline.
