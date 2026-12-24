# Candidate: Stream Hybrid Broadcasts With Unbounded Encoder Keyframe Intervals

Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: When an encoder uses overly long or variable keyframe intervals beyond the ingest platform limit, adaptive viewers stall on join and reconnects take many seconds; lock keyframe cadence to the exact platform-specified interval and verify sustained uplink headroom before going live.
Source Context: Live multi-bitrate broadcast encoder sending video to remote viewers
Evidence: Service reliability guidance stresses enforcing explicit boundary limits and verifying headroom under peak traffic to prevent cascading stalls.
