# Candidate: Live Drop-Rate Hotfix Shipped Without Pre-Patch Snapshot

Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: When a live-service reward table hotfix goes out without storing the prior baseline tuning version and transaction timestamp, a misconfigured multiplier cannot be rolled back cleanly or audited for clawbacks. Version every economy table and tag currency grants with the active tuning revision.
Source Context: Online game backend operating live seasonal reward tables and player trading economies.
Evidence: Operational reliability standards require versioned configuration rollbacks for high-impact state changes.
