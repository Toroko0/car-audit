# Candidate: Animating Flex Basis
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Never animate layout-altering properties like flex-basis, width, or margin; use transform: scale() to avoid forced synchronous layouts.
Source Context: Sidebar expansion animation
Evidence: Expanding the sidebar caused the entire application grid to recalculate 60 times a second, draining battery and dropping frames.
