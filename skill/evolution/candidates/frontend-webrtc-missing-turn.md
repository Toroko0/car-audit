# Candidate: Missing TURN Server
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always provision and configure a TURN server (relay) alongside STUN servers to guarantee connection success across strict enterprise symmetric NATs.
Source Context: Peer-to-peer video call
Evidence: The video call failed to connect for 30% of users because they were on corporate VPNs that blocked direct peer-to-peer UDP traffic.
