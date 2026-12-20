# Candidate: Grid Overlapping Z-Index
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Explicitly manage z-indexes when forcing CSS Grid items to overlap into the same grid area, as source order dictation can lead to unpredictable stacking.
Source Context: Magazine-style layout grid
Evidence: The text overlay disappeared behind the background image on Firefox because the DOM source order rendered the image last.
