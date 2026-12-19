# Candidate: Client-Authoritative Cooldown and Inventory Validation
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Enforcing ability cooldowns or consumable deductions solely on the game client allows modified clients to bypass limits via packet replay or memory edits. Validate cooldown timestamps and inventory mutations authoritatively on the server.
Source Context: Online multiplayer action game backend
Evidence: Modified clients trigger zero-cooldown abilities when the server accepts action requests without checking elapsed server time
