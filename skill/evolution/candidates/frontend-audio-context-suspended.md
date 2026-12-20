# Candidate: Suspended Audio Context
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Resume the AudioContext within a direct user interaction callback (click/touch), as browsers auto-suspend audio initialized on page load.
Source Context: Web game audio engine
Evidence: No sound played for users because the AudioContext remained in a "suspended" state awaiting a user gesture.
