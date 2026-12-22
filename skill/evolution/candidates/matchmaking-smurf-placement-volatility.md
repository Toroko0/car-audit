# Candidate: Matchmaking Placement Rating Volatility
Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Applying fixed rating deltas to newly created accounts traps high-skill newcomers in beginner lobbies for too many matches; use uncertainty-weighted calibration deltas that start wide and decay as match confidence converges.
Source Context: Competitive multiplayer matchmaking rating service
Evidence: A calibration queue using a flat 25-point adjustment required over thirty consecutive wins before moving an experienced player out of entry-tier lobbies.
