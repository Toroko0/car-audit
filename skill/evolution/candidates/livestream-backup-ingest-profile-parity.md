# Candidate: Match Encoding Profiles Across Primary and Backup Live Ingest Streams
Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: Configure identical resolution, bitrate, codec, and keyframe interval across primary and backup ingest URLs, and route them over separate network uplinks; mismatched backup parameters or shared ISPs defeat automatic live-stream failover.
Source Context: Hybrid conference livestream redundancy setup
Evidence: Sending a different resolution or keyframe interval on the backup ingest triggers platform warnings and stalls viewer playback during primary uplink drops.
