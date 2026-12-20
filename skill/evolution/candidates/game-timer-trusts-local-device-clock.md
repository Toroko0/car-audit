# Candidate: Client-Side Economy Timers Allowing System Clock Manipulation
Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Gating daily rewards, energy refills, or idle crafting timers against the player's local device clock lets users advance system dates to bypass cooldowns and duplicate premium payouts. Authoritatively compute all reward cooldowns and claim timestamps on a synchronized game server clock.
Source Context: live-service game reward timer validation
Evidence: Advancing a device clock forward unlocks recurring daily chests immediately when clients omit server timestamp checks.
