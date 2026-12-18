# Candidate: Dead Reckoning Rubberbanding
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Extrapolating remote player movement (dead reckoning) without applying a smoothing or interpolation curve causes violent position snapping when authoritative server packets arrive. Fix: Use linear or cubic spline interpolation between the extrapolated position and the new authoritative server position over a short timeframe (e.g., 100ms).
Source Context: syncing player movement in a fast-paced multiplayer racing game.
Evidence: Players complain that opponent cars randomly teleport 5 meters backward whenever there is a minor network jitter or packet loss.
