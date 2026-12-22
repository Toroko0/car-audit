# Candidate: Slow Initial MMR Calibration Allows Prolonged Smurfing
Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Applying the same small Elo K-factor to new accounts as veteran accounts traps experienced alt accounts in beginner lobbies for dozens of matches. Use higher initial uncertainty variance such as Glicko rating deviation to accelerate convergence during early placement games.
Source Context: competitive online matchmaking system
Evidence: With a fixed low K-factor, a high-skill test account required over 30 consecutive wins to reach its true skill bracket while decaying match quality for novices.
