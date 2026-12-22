# Candidate: Client Authority Speedhack Validation Gap
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Accepting raw client world-position coordinates without checking elapsed time and maximum movement velocity lets modified clients teleport across maps; validate movement deltas server-side against character speed bounds and terrain collisions.
Source Context: Authoritative multiplayer movement validation
Evidence: Modified clients bypassed obstacle walls by transmitting jump deltas larger than physically reachable within one server tick.
