# Candidate: Signed 32-Bit Game Currency Overflow Wrapping to Negative

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Storing rapidly inflating endgame currencies in signed 32-bit integers wraps balances negative once totals cross 2147483647, locking shops and upgrades. Use 64-bit integers with saturating arithmetic and enforce explicit upper wallet caps before adding rewards.
Source Context: Incremental strategy game economy service
Evidence: Signed 32-bit integers overflow at 2147483647 and wrap or lose precision when scaled into floating-point formats.
