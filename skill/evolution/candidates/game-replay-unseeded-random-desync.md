# Candidate: Deterministic Replay Using Unseeded Math Random
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Calling global unseeded random helpers inside physics or combat ticks causes client replays and server audit simulations to diverge immediately. Isolate deterministic seeded RNG streams per match instance.
Source Context: Multiplayer replay verification system
Evidence: Automated anti-cheat replay check flags false desyncs on legitimate physics bounces.
