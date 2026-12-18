# Candidate: Animating Width and Height
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Animate transform and opacity properties instead of width, height, or margins to utilize GPU acceleration and avoid reflows.
Source Context: Expandable accordion menu
Evidence: Animating the height property caused severe frame drops on low-end mobile devices.
