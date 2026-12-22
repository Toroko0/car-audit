# Candidate: Livestream Unencrypted Backup Stream Key Leak
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Showing encoder configuration dialogs during live screen shares exposes persistent RTMP stream keys to viewers, risking broadcast hijacking; keep keys hidden in masked profile configs and rotate keys immediately if flashed on air.
Source Context: Live technical broadcast setup checklist
Evidence: A tutorial streamer briefly revealed an unmasked encoder window and had to abort and rotate broadcast credentials mid-event.
