# Candidate: Hard Reconciliation Snaps Cause Rubberbanding Under Packet Loss
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Immediately overwriting the client position with an authoritative server snapshot on small prediction mismatches creates jarring rubberbanding under jitter. Smooth minor divergence with exponential interpolation and reserve hard snaps for large threshold breaches.
Source Context: real-time multiplayer action game networking
Evidence: Under 80 ms jitter, instant position snapping caused visible teleporting every few frames while smoothed reconciliation preserved crisp visual continuity.
