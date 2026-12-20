# Candidate: Remote Podcast Relying Solely on Compressed Call Audio
Target: playbooks/creative-and-media/audio-and-video/podcasts-and-interview-shows.md
Rule: Recording remote podcast interviews exclusively from compressed VoIP call audio introduces unrecoverable packet-loss glitches and bandwidth throttling artifacts. Capture local uncompressed WAV tracks on each participant's device as the primary master.
Source Context: Remote multi-host podcast production
Evidence: Transient Wi-Fi jitter ruins entire interview segments when no local double-ender recording exists
