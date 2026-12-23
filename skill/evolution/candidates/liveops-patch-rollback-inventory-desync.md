# Candidate: LiveOps Patch Rollback Desyncing Campaign State

Target: playbooks/technology/games-and-interactive/ttrpg-campaigns-and-liveops.md
Rule: Reverting a live seasonal event update without restoring a matching inventory and quest snapshot leaves players with orphaned tokens or duplicated rewards. Pair every scheduled content drop with a versioned state backup and tested rollback procedure before launch.
Source Context: Game operations producer coordinating a seasonal campaign patch and emergency revert runbook.
Evidence: Continuous delivery documentation recommends pairing deployment rollbacks with compatible state and artifact versioning to avoid partial transitions.
