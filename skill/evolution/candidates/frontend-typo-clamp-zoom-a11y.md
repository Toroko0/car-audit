# Candidate: Clamp Breaking Browser Zoom
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: When using CSS `clamp()` for fluid typography, incorporate relative units (`rem`) rather than purely `vw` to ensure text still scales when users activate browser zoom.
Source Context: Fluid typography configuration
Evidence: Visually impaired users could not read the text because zooming the browser to 200% had zero effect on the heavily `vw`-clamped font size.
