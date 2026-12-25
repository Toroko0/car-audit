# Candidate: Currency Conversion Rounding Allowing Infinite Micro-Arbitrage

Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Allowing two-way currency exchanges with round-to-nearest math at small batch sizes lets players repeatedly convert tiny amounts to manufacture free value. Always apply floor rounding in favor of the house on conversions and enforce minimum trade lot sizes.
Source Context: Virtual marketplace currency exchange endpoint
Evidence: Floating-point and rounding discrepancies accumulate rapidly when small conversions are executed in tight loops.
