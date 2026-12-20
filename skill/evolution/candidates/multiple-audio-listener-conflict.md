# Candidate: Multiple Audio Listener Conflict
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Instantiating multiple active AudioListener components in a single game scene causes the audio engine to mute all spatial sounds and throw console spam. Fix: Ensure only one AudioListener is active globally (usually attached to the active main camera) and disable listeners on spawned prefabs.
Source Context: spawning multiple player prefabs into a local multiplayer splitscreen arena.
Evidence: The game goes completely silent and the console is flooded with 'There are 4 audio listeners in the scene' warnings.
