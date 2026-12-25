# Candidate: Encoding Livestream Video Near Peak Uplink Capacity

Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: Setting live encoder video bitrate close to the measured venue upload ceiling triggers dropped frames and stream disconnects during minor network jitter. Cap total audio plus video bitrate at roughly half of sustained tested uplink bandwidth.
Source Context: Hybrid broadcast production checklist for multi-camera live streaming
Evidence: Variable-bitrate spikes routinely exceed nominal encoder targets by 25 to 40 percent, saturating links that lack adequate sustained upload headroom.
