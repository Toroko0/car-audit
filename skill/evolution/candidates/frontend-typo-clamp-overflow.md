# Candidate: Clamp Minimum Overflow
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Ensure the minimum value in `clamp(MIN, VAL, MAX)` is small enough to fit within narrow mobile screens (e.g., iPhone SE) without causing horizontal scrolling.
Source Context: Hero headline styling
Evidence: The 40px minimum clamp on the hero heading forced the word to break out of the viewport on 320px wide devices.
