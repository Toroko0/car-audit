# Candidate: Game Economy Missing Trade Transaction Idempotency
Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Updating buyer and seller inventories in separate writes opens a race window where timed disconnects duplicate currency or items. Wrap every player trade in one atomic server transaction with unique request IDs.
Source Context: Live-service multiplayer trading economy
Evidence: Exploiters crash a shard mid-trade to retain both the transferred item and outgoing coins.
