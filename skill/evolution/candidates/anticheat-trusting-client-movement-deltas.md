# Candidate: Anti-Cheat Trusting Client Movement Deltas
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Letting the game client assert authoritative positions or ability cooldowns without server-side velocity and state checks enables trivial packet tampering. Validate every gameplay mutation on the authoritative server.
Source Context: Multiplayer game server authority validation
Evidence: Modified client crosses the map instantaneously and bypasses weapon reload timers.
