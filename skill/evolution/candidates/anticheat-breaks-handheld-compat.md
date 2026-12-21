# Candidate: Anti-Cheat Client Checks Break Legitimate Linux or Steam Deck Players
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Explicitly test anti-cheat runtime updates against supported compatibility layers and handheld OS environments inside staging before shipping live patches. Unannounced kernel-driver changes lock out legitimate paying players overnight.
Source Context: Multiplayer update shipping client verification flags untested on handheld Linux builds
Evidence: Hundreds of legitimate players lost match access until a hotfix rolled back flags; adding handheld compatibility smoke checks prevented repeat lockouts.
