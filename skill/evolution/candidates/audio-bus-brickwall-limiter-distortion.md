# Candidate: Audio Bus Brickwall Limiter Distortion
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Applying aggressive zero-lookahead brickwall limiters on the master game audio bus to prevent clipping introduces severe inter-modulation distortion during loud combat scenes. Fix: Use multi-band peak limiters with 5ms lookahead windows and implement gain staging across individual sub-mix buses.
Source Context: mastering the final game audio output mix bus for console distribution.
Evidence: Explosion sound effects sound harshly distorted and muffled whenever multiple weapon sound effects trigger simultaneously.
