# Candidate: Trusting Client-Sent Damage Values Enables Trivial Combat Cheats
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Accepting damage amounts, cooldown timestamps, or inventory grants computed exclusively on the player client lets tampered packets insta-kill opponents or duplicate items. Keep combat resolution, cooldown enforcement, and inventory mutations strictly server-authoritative with sanity bounds.
Source Context: multiplayer game security architecture
Evidence: Moving hit-validation and damage math onto the game server eliminated packet-edited one-shot exploits immediately.
