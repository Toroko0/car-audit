# Candidate: Multiplayer Netcode Trusting Client Hit Detection
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: When multiplayer combat trusts client-reported hit confirmations without server-side lag-compensated validation, trivial memory edits enable instant-kill cheats; validate line-of-sight and cooldowns on the authoritative server.
Source Context: Multiplayer netcode security review
Evidence: Unvalidated client hit packets allowed modified clients to hit targets through walls.
