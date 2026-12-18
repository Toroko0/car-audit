# Candidate: UDP Packet Fragmentation Loss
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Sending a game state payload larger than the network Maximum Transmission Unit (MTU, typically ~1500 bytes) over raw UDP causes silent drops, as UDP lacks built-in reassembly guarantees across diverse routers. Fix: Implement an application-layer packet fragmentation and reassembly system, or keep UDP payload sizes strictly under 1200 bytes.
Source Context: broadcasting the initial world state to a new player joining an active multiplayer server.
Evidence: The new player never fully loads into the map because the massive 4KB initialization packet is silently discarded by an intermediate ISP router.
