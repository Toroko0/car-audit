# Candidate: Store Late-Game Economy Balances in Narrow 32-Bit Signed Integers

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: When long-running economy inflation pushes player currency or score totals past the maximum 32-bit signed integer value, balances wrap negative and break store or progression checks; use 64-bit integer types or explicit saturation caps tested at the upper boundary.
Source Context: Long-running progression economy with compounding reward multipliers
Evidence: Standard numerical representation documentation highlights finite bit-width limits and overflow hazards when values exceed type maximums.
