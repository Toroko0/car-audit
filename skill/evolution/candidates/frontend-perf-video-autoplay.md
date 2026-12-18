# Candidate: Unmuted Autoplay Blocking
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always add the muted attribute to <video autoplay> tags to ensure successful playback across modern mobile and desktop browsers.
Source Context: Landing page background video
Evidence: The background video refused to play on iOS Safari because it contained an audio track and was unmuted.
