# Candidate: Live Matchmaking Maintenance Dropping Queued Parties Silently

Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: When backend matchmaking pools restart during a rolling deployment without draining active lobby queues first, connected parties wait indefinitely on stale tickets or get split across servers. Enter drain mode to finish pending formations and notify queued clients to re-queue cleanly.
Source Context: Multiplayer online service operating live matchmaking servers during rolling backend updates.
Evidence: Service reliability engineering guidelines require graceful draining before terminating stateful routing workers.
