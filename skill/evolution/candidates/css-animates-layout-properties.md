# Candidate: CSS Animations Trigger Layout Thrashing Instead of Transform Opacity
Target: playbooks/technology/software/frontend/css-layout-and-animations.md
Rule: Animate GPU-composited transform and opacity properties rather than mutating width, height, top, or left values during transitions. Layout-triggering animations force costly full-page reflows and stutter on mid-range mobile devices.
Source Context: Slide-out navigation drawer animating horizontal margin offsets on every frame
Evidence: Mobile frame rates dropped during drawer open transitions; swapping to translateX restored silky 60 fps motion cleanly.
