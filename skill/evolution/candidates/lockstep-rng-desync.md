# Candidate: Lockstep RNG Desync
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Using an unseeded or un-synchronized Random Number Generator (RNG) for gameplay events in a deterministic lockstep multiplayer game guarantees immediate client divergence. Fix: Initialize a synchronized pseudorandom number generator (PRNG) with a shared seed on all clients before starting the match, and isolate UI/visual RNG from gameplay logic.
Source Context: implementing critical hit logic in a peer-to-peer real-time strategy (RTS) game.
Evidence: Client A sees their unit land a critical hit and survive, while Client B's simulation rolls differently, causing the unit to die and throwing the two game states out of sync permanently.
