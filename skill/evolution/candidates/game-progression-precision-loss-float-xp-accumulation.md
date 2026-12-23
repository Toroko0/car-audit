# Candidate: Accumulating Experience Points in 32-Bit Floats Freezes High-Level Progression

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Storing large lifetime XP totals as single-precision floating-point numbers causes small combat rewards to round down to zero past 16 million. Track cumulative progression in 64-bit integers and apply display formatting only at the UI layer.
Source Context: Long-running role-playing progression service computing incremental reward grants
Evidence: Python floating point documentation details precision loss when adding small increments to large binary floats
