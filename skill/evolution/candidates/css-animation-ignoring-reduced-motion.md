# Candidate: CSS Animation Ignoring Prefers-Reduced-Motion
Target: playbooks/technology/software/frontend/css-layout-and-animations.md
Rule: Shipping aggressive scrolling or pulsing animations without honoring the prefers-reduced-motion media query causes vestibular discomfort and fails accessibility expectations. Wrap non-essential motion in a reduced-motion guard.
Source Context: Web frontend CSS animation polish
Evidence: Users with OS reduced-motion enabled still encounter rapid sliding hero transitions.
