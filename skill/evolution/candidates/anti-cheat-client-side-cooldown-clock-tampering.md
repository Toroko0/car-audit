# Candidate: Client-Side Ability Cooldowns Enable Speed-Hack Bypass
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Gating combat ability cooldowns or fire-rate limits exclusively on client-side timers lets tampered clients accelerate local clocks and spam actions faster than allowed. Validate elapsed server timestamps for every gated action before applying state changes.
Source Context: Real-time multiplayer action game handling player combat requests
Evidence: Modified client DLL scaling delta-time by 2x fires rate-limited abilities at double cadence until the server enforces authoritative cooldown timestamps.
