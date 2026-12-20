# Candidate: Unthrottled Game Netcode Sending Full World State Per Tick
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Broadcasting every entity's complete transform and state on every server simulation tick exhausts client downstream bandwidth in crowded scenes and triggers packet fragmentation. Use delta compression against the last acknowledged snapshot combined with spatial interest culling per client.
Source Context: real-time multiplayer snapshot replication
Evidence: Player counts above small lobbies trigger sharp packet loss spikes when servers replicate unculled full-world snapshots.
