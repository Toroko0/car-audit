# Candidate: Default floating-point currency drift

Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Storing virtual currency balances or percentage multipliers as raw binary floats silently leaks rounding pennies across thousands of micro-transactions. Represent all currencies as exact integer minor units and apply deterministic rounding rules at each step.
Source Context: Multiplayer game economies and virtual storefront ledgers
Evidence: Floating-point arithmetic documentation demonstrates that binary fractions introduce representation error unsuitable for exact currency math.
