# Candidate: Unbounded Interpolation Buffer Locks Remote Entities Behind Server
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Growing the client entity-interpolation buffer dynamically during packet loss without a hard ceiling or catch-up decay leaves remote actors permanently delayed seconds behind live state. Clamp interpolation delay and gradually converge back to the target snapshot window.
Source Context: Authoritative-server multiplayer game interpolating remote player transforms
Evidence: After a brief 1.5-second network stall, adaptive jitter buffering leaves remote positions lagging by 2 seconds for the remainder of the match.
