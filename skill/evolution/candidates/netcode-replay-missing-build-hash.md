# Candidate: Competitive Game Replays Desync Across Minor Physics Patch Versions
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Stamp deterministic lockstep replay files with exact simulation version hashes and warn users gracefully when opening replays across incompatible builds. Unversioned replays diverge unpredictably after minor tuning patches.
Source Context: Strategy game storing raw input logs with zero version metadata header
Evidence: Old tournament replays played back completely different match outcomes post-patch; embedding build hashes kept replay handling transparent.
