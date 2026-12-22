# Candidate: Missing Server Tick-Rate Sanity Checks Permit Speedhacks
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Applying every incoming client movement packet without validating elapsed server time and maximum legal velocity lets tampered clients teleport across maps instantly. Clamp movement deltas against server delta time, flag impossible speeds, and reconcile violating positions authoritatively.
Source Context: multiplayer anti-cheat validation
Evidence: Enforcing server-side movement envelope checks blocked basic speed-hack injectors without impacting normal latency.
