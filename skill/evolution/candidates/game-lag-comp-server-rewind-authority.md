# Candidate: Server-Authoritative Lag Compensation Rewinds Hitboxes with Bounded History
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Perform hit validation on the server using a bounded history buffer of hitbox snapshots indexed by the shooter's render timestamp rather than trusting client hit claims; cap maximum rewind duration so spoofed stale timestamps cannot register hits against long-moved targets.
Source Context: Authoritative multiplayer shooter hit-registration loop
Evidence: Client-trusted hit claims enable aim and wall-hit exploits, whereas checking against live server hitboxes unfairly penalizes high-latency players viewing interpolated entities.
