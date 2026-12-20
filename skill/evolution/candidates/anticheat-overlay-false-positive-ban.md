# Candidate: Anti-Cheat Kernel Drivers Crashing on Third-Party Overlays
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Flagging unsigned GPU monitoring utilities, accessibility screen readers, or chat overlays heuristically triggers false-positive kicks and support backlogs among legitimate players. Maintain a tested compatibility allowlist for common benign overlays and stage heuristic rules in shadow-log mode first.
Source Context: pc game anti-cheat false positive handling
Evidence: Legitimate players running standard capture or accessibility tools encounter sudden launch blocks after aggressive signature updates.
