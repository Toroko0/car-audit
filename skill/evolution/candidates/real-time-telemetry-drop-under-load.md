# Candidate: Real Time Telemetry Drop Under Load
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Streaming critical patient physiological telemetry over TCP without priority QoS queues causes packet buffering stalls that drop real-time alarm alerts. Fix: Stream telemetry over UDP with forward error correction (FEC) and prioritize alert packets using DiffServ DSCP network tagging.
Source Context: designing real-time patient monitoring software for intensive care units.
Evidence: Patient cardiac arrest alarms are delayed by 8 seconds during network congestion because telemetry packets buffered behind low-priority waveform data.
