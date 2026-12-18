# Candidate: HRTF Spatial Elevation Confusion
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Applying 3D Head-Related Transfer Function (HRTF) binaural filtering without spectral pinna notch cues creates elevation ambiguity, confusing sounds above versus below the player. Fix: Incorporate pinna spectral notch filtering and early reflection delays into 3D HRTF spatialization profiles.
Source Context: implementing 3D spatial audio positioning for a competitive first-person shooter.
Evidence: Competitive players mis-locate enemy footsteps coming from an upper floor as originating from the basement directly beneath them.
