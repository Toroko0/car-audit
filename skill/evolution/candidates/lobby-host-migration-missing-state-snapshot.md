# Candidate: Lobby Host Migration Missing State Snapshot
Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Dropping an entire peer-hosted multiplayer match the moment the host disconnects punishes all remaining players with lost progress; replicate minimal match state snapshots periodically so a new host can promote seamlessly.
Source Context: Peer-hosted cooperative game lobby service
Evidence: Matches terminated immediately whenever a host suffered a brief Wi-Fi blip, eroding repeat party retention.
