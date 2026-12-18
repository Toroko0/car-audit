# Candidate: WebSocket Fanout Subscriber Backpressure Buffer Overflow

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Broadcaster loops pushing events to thousands of channel subscribers without checking per-socket backpressure cause slow subscribers to consume unbounded server memory. Monitor per-socket outbound queue length and disconnect consumers exceeding configured byte or message thresholds.
Source Context: High-concurrency realtime pubsub fanout engine
Evidence: Node.js process heap memory exhausts during live broadcast events when slow mobile connections back up in the fanout dispatch loop.
