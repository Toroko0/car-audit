# Candidate: Missing Auto-Pause on Window Focus Loss
Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: When single-player games ignore OS focus-loss events, background notifications or accidental task switches leave avatars taking lethal damage unattended; automatically pause simulation and mute looping SFX on blur.
Source Context: Desktop playtest losing progress after a system update dialog stole window focus
Evidence: Hooking pause logic to application focus events prevented unintended off-screen losses.
