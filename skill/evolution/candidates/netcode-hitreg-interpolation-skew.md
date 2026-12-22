# Candidate: Netcode Hit Validation Missing Rewind
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Validating projectile hits solely against current server positions ignores client interpolation delay and causes visually accurate shots on moving targets to miss; implement bounded server-side lag compensation with a strict maximum rewind cap.
Source Context: Authoritative real-time multiplayer combat server
Evidence: At 90ms round-trip latency, shots aimed squarely at a sprinting target consistently missed on the server until position history rewind was enabled.
