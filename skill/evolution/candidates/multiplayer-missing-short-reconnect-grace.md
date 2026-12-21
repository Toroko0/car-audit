# Candidate: Multiplayer Match Missing Short Reconnect Grace
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Applying instant match bans when a client socket drops briefly turns transient router hiccups into permanent loss penalties. Hold disconnected slots for a short grace window allowing seamless rejoin.
Source Context: Competitive multiplayer disconnect handling
Evidence: Players receive escalating queue penalties after brief ISP blips lasting under fifteen seconds.
