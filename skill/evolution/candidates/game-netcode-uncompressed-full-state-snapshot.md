# Candidate: Game Netcode Uncompressed Full-State Snapshot
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Broadcasting full world-entity state arrays every tick instead of delta-compressed snapshots saturates upload bandwidth in large matches and spikes packet loss; transmit only changed entity fields relative to the last acknowledged client tick.
Source Context: Real-time multiplayer state replication engine
Evidence: Lobby bandwidth usage tripled past 32 players until bit-packed delta snapshots replaced full state broadcasts.
