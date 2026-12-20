# Candidate: Blocking on ICE Gathering
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Implement Trickle ICE to exchange candidates sequentially as they are found, rather than blocking the call initiation waiting for the gathering state to complete.
Source Context: WebRTC connection setup
Evidence: Call setup took an agonizing 10 seconds because the client waited to gather every local network interface before sending the offer.
