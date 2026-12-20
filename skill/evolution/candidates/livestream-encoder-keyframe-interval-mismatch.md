# Candidate: Live Stream Encoder Keyframe Interval Exceeds Platform Spec
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Leaving live broadcast encoders on automatic or overly long keyframe intervals delays player startup, triggers re-buffering loops, and breaks HLS segment alignment across viewers. Lock GOP keyframe intervals to two seconds matching the target streaming ingest specification.
Source Context: Live broadcast encoder profile configuration checklist
Evidence: Ingest health monitors emit recurring keyframe warnings and viewer join times degrade until GOP interval is locked.
