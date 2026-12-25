# Candidate: Silent Cross-Region Fallback Without Player Confirmation

Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: When a lobby queue silently widens into distant server regions after a short wait timer, players get dropped into high-latency matches without consenting to degraded hit registration. Show an explicit latency threshold banner and let players opt out of out-of-region expansion before match lock.
Source Context: Competitive multiplayer queue searching during off-peak regional hours
Evidence: Unannounced routing shifts introduce variable round-trip delay that degrades fairness and increases mid-match disconnects.
