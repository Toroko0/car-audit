# Candidate: Progression Counter Overflow at Signed 32-Bit Limit

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Storing cumulative currency, score, or XP counters in fixed 32-bit signed integers causes silent wrap-around to negative values once totals exceed 2,147,483,647 in long-running progression loops. Use 64-bit integer or safe-integer numeric types with explicit upper-bound clamping and boundary tests.
Source Context: Long-running progression loop accumulating exponential currency across repeated prestige cycles
Evidence: MDN documentation defines explicit safe integer limits beyond which standard numeric arithmetic loses precision or overflows silently.
