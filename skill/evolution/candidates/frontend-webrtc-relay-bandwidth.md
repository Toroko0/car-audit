# Candidate: TURN Relay Bandwidth Exhaustion
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Monitor `iceconnectionstatechange` to detect when a call falls back to a TURN relay, and dynamically lower video bitrates to prevent server saturation.
Source Context: WebRTC video architecture
Evidence: The cloud bill spiked and calls stuttered because hundreds of HD video streams fell back to relaying through the single TURN server.
