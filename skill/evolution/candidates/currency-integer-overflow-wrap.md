# Candidate: 32-bit currency balance overflowing into negative values

Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Storing high-inflation virtual currency in signed 32-bit integers causes balances exceeding 2.14 billion to wrap negative or fail transactions. Use 64-bit integers with explicit upper cap checks and atomic balance clamping before crediting rewards.
Source Context: Multiplayer game economy backend using 32-bit signed integer wallets
Evidence: Signed 32-bit integers overflow at 2147483647 per standard fixed-width integer arithmetic
