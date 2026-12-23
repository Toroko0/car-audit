# Candidate: Optimistic Upgrade Spend Lacks Rollback on Disconnect

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Deducting progression currency locally before the server confirms an upgrade transaction permanently consumes resources or desyncs unlock state when a packet drops mid-commit. Use an atomic server-side transaction with an idempotency key and roll back pending client state on timeout.
Source Context: Multiplayer action game handling player crafting and gear upgrades during unstable mobile connectivity
Evidence: Database transaction isolation guidance requires atomic commit semantics so failed or interrupted updates roll back cleanly without leaving partial state.
