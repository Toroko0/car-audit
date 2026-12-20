# Candidate: Realtime Stream Sequence Gap Discontinuity Silent Hole

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Reconnecting real-time stream consumers without monotonically increasing sequence IDs causes missed messages during brief network drops. Provide a since_seq replay window or force a full state resync.
Source Context: Real-time event streaming sequence gap recovery engine
Evidence: Brief 5-second socket drop caused client to miss 3 critical order status updates without error detection.
