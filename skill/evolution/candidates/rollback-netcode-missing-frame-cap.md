# Candidate: Rollback Netcode Missing Max Frame Limit
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Letting rollback buffers rewind dozens of frames without a hard cap spikes frame time and ruins match playability during packet bursts. Cap max rollback frames and degrade cleanly to input delay or disconnect notice.
Source Context: Real-time fighting and action netcode
Evidence: Brief Wi-Fi drop freezes both peers while simulation attempts excessive retroactive ticks.
