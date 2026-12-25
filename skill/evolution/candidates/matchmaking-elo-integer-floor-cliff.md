# Candidate: Matchmaking Rating Floor Compression Cliff

Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Clamping visible and internal matchmaking ratings to a hard floor traps brand-new beginners and chronic losers in one bucket, causing skewed stomp matches. Separate cosmetic display ranks from an unclamped internal rating with active uncertainty tracking.
Source Context: Competitive multiplayer lobby ranking system design reviewing bottom-tier queue balance after seasonal resets
Evidence: Bounded floating-point clamping loses ordinal distinction when disparate inputs collapse onto the same numeric edge.
