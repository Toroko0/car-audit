# Candidate: Matchmaking Lobbies Missing Idle-Host Migration Timeout
Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Letting player-hosted peer lobbies stay pinned to a disconnected or AFK host freezes the entire match group and forces manual requeueing. Detect host heartbeat timeouts quickly, promote the lowest-latency connected peer automatically, and synchronize lobby state cleanly.
Source Context: peer-hosted multiplayer game lobby
Evidence: A single AFK party leader blocks all lobby members from starting or recovering matches until host migration runs.
