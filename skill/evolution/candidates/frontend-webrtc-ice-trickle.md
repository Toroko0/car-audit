# Candidate: Missing Trickle ICE
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Implement Trickle ICE to send candidates to the peer immediately as they are discovered, drastically reducing the time required to establish a WebRTC connection.
Source Context: Peer-to-peer video connection
Evidence: The video call took 15 seconds to connect because the client waited to gather every single ICE candidate before sending the SDP offer.
