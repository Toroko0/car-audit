# Candidate: State Snapshot Packet Exceeding Path MTU Threshold

Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: When entity counts climb in late-match chaos and full UDP world snapshots exceed typical network path MTU limits, silent IP fragmentation multiplies packet-loss probability and freezes client interpolation. Delta-compress snapshots and split updates below conservative byte ceilings with per-chunk reassembly tracking.
Source Context: Multiplayer action server scaling active entities during peak end-of-round skirmishes
Evidence: Single dropped IP fragment invalidates the entire datagram, sharply amplifying effective packet loss under congestion.
