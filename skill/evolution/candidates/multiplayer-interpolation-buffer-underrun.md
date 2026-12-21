# Candidate: Multiplayer Client Interpolation Buffer Underrun
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Sizing the client entity interpolation buffer smaller than jitter spikes starves smooth playback and triggers constant extrapolation snapping. Adapt interpolation delay to at least two snapshot intervals plus jitter margin.
Source Context: Real-time multiplayer state synchronization
Evidence: Remote characters hitch visibly on minor packet delays despite low average ping.
