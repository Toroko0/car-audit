# Candidate: Default Unreliable Channel Drops One-Shot Lifecycle Events

Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Sending match-end, spawn, or state-transition signals on the default unreliable transport channel silently drops packets under burst loss, leaving clients desynchronized until timeout. Route discrete state transitions over a reliable ordered channel with explicit sequence acknowledgments.
Source Context: Peer-to-peer and dedicated server real-time multiplayer session transport
Evidence: Floating-point and packet ordering specs highlight that unacknowledged transitions diverge silently under loss
