# Candidate: Heavy SVG CSS Animations
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid animating complex SVG paths with CSS transitions; use optimized JS libraries (like GSAP) or WebGL for heavy vector animations.
Source Context: Animated loading spinner
Evidence: Animating a complex SVG dashed stroke consumed 30% of the CPU and caused laptop fans to spin up.
