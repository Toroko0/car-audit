# Candidate: Multiplayer Netcode Missing Input Buffer Sequence Wraparound
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Comparing packet sequence numbers with naive greater-than operators causes older delayed packets to be treated as brand new once 16-bit sequence counters wrap around past 65535. Use modular wrap-safe comparison helpers across all snapshot acknowledgments and input buffers.
Source Context: udp game networking protocol
Evidence: Long-running sessions suddenly drop valid updates or accept stale state when unsigned sequence IDs roll over.
