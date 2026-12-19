# Candidate: Livestream Variable Keyframes Breaking Ingest Transcoding
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Broadcasting live video with variable keyframe intervals or no redundant ingest stream causes platform transcoder stalls and dropped streams. Lock keyframe intervals to 2 seconds and configure a backup ingest endpoint.
Source Context: Live video broadcast encoding
Evidence: Streaming platforms reject or buffer feeds when GOP length exceeds two seconds during high-motion scenes
