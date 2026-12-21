# Candidate: Unbounded Lag Compensation Permits Hit Registration Behind Cover
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: In server-authoritative multiplayer shooters, clamp lag-compensation rewind windows to a strict latency ceiling (such as 150 to 200 ms). Unbounded rewind lets high-latency clients register hits on targets that already moved safely behind solid cover on the server timeline.
Source Context: Online competitive arena game implementing server-side history rewind for projectile hit checks
Evidence: Testing with simulated 400 ms packet delay allowed shots fired after a target entered cover to register as valid hits; clamping maximum rewind depth eliminated unfair behind-cover eliminations.
