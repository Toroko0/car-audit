# Candidate: Missing TURN Server Fallback
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always provision and configure TURN servers alongside STUN servers to guarantee WebRTC connectivity across strict symmetric NATs and corporate firewalls.
Source Context: WebRTC signaling configuration
Evidence: Users on an enterprise VPN could not establish video calls because peer-to-peer UDP traffic was completely blocked.
