# Candidate: Anti-Cheat Relying on Client-Side Integrity Check Only
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Accepting self-attested anti-tamper booleans from an untrusted client allows modified binaries to spoof healthy checks effortlessly. Pair client signals with authoritative server-side behavioral and physics validation.
Source Context: Multiplayer game security hardening
Evidence: Patched client sends valid heartbeat flags while submitting impossible hit-rate telemetry.
