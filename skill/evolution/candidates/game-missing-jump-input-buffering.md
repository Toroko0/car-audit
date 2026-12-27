# Candidate: Missing Jump Input Buffering Near Landing
Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: When jump inputs pressed milliseconds before touching ground are discarded outright, controls feel sticky during fast chains; store the press in a brief 100ms input buffer and execute immediately on landing.
Source Context: Platformer playtest feedback reporting missed jumps during rapid multi-ledge sequences
Evidence: Adding a 100ms landing buffer made traversal feel noticeably crisper and more forgiving.
