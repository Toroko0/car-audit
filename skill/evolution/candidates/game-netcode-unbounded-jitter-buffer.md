# Candidate: Unbounded Snapshot Jitter Buffer Inflates Input Delay
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Allowing a client snapshot interpolation jitter buffer to grow without a hard ceiling after transient packet bursts leaves players stuck with permanent multi-hundred-millisecond visual delay even after the network recovers. Cap buffer depth and gradually shrink excess ticks back toward target latency.
Source Context: real-time multiplayer game client netcode
Evidence: After a brief Wi-Fi stall, an uncapped jitter buffer retains stale interpolation delay for the remainder of the match instead of draining excess queued snapshots.
