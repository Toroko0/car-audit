# Candidate: Multiplayer Netcode Trusts Client Movement Speed Without Server Clamping
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Validate movement deltas, teleport limits, and stamina budgets authoritatively on the game server rather than accepting client-reported coordinates verbatim. Unchecked client positions enable instant speed-hacks and out-of-bounds clipping.
Source Context: Cooperative online game replicating client transform packets directly to peer lobbies
Evidence: Modified clients bypassed locked map doors with single position jumps; adding server-side delta clamping blocked invalid movement packets immediately.
