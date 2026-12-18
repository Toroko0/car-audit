# Candidate: Nagle Delayed Ack Latency Stall
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Leaving Nagle's algorithm enabled (TCP_NODELAY=false) on low-latency socket servers interacts with TCP Delayed ACKs to introduce 200ms round-trip latency stalls. Fix: Disable Nagle's algorithm by setting TCP_NODELAY=true (TCP socket option) on all real-time API server sockets.
Source Context: building a real-time trading backend issuing small socket data packets.
Evidence: API response latency periodically spikes by exactly 200ms when sending small data frames over TCP connections.
