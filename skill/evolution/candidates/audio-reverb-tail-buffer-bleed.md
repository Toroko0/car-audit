# Candidate: Audio Reverb Tail Buffer Bleed
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Failing to clear active audio DSP reverb tails when a player transitions between different environmental audio zones leaks indoor reverberation into outdoor scenes. Fix: Trigger a smooth linear decay flush (ClearReverbBuffers) on active audio bus filters during environment zone transitions.
Source Context: configuring audio zone triggers in a game audio engine (like Wwise or FMOD).
Evidence: Players hear cavernous indoor cathedral reverb tails echoing after stepping out into an open desert scene.
