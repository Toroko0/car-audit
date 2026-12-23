# Candidate: Matchmaking Rating Floor Clamping Distortion

Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: When matchmaking clamps extreme losing streaks at a hard zero or minimum rating floor, new and struggling players collapse into a single bucket regardless of actual skill gap. Keep an unclamped internal rating value for pairing while clamping only the displayed tier badge.
Source Context: Generic competitive multiplayer matchmaking service using numeric skill ratings
Evidence: Observed in lobby balance simulations where floor-clamped ratings pooled wide skill disparities into identical entry-tier queues.
