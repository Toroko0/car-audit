# Candidate: WebRTC ICE Candidate Gathering Timeout Relay Fallback Failure

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: When WebRTC STUN candidate gathering stalls on restrictive firewalls, missing TURN server credentials or failing to set iceCandidatePoolSize causes peer connection establishment timeouts. Configure fallback TURN servers over TCP port 443 with short-lived ephemeral credentials.
Source Context: Realtime media streaming gateway ICE gatherer
Evidence: Direct peer-to-peer connection attempts fail silently when UDP traffic is blocked by enterprise NAT gateways.
