# Candidate: Client-Authoritative Hit Validation Allows Impossible Reach
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Trusting client-reported damage events or target positions without server-side raycast and distance verification lets tampered clients hit targets across walls or beyond weapon range. Reconcile combat hits on the server using bounded lag-compensated position history and reject out-of-envelope claims.
Source Context: competitive multiplayer game server security
Evidence: Modified game clients submit valid-looking hit packets from impossible sightlines whenever servers skip authoritative line-of-sight checks.
