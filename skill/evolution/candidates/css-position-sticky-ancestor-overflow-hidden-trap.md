# Candidate: CSS position sticky broken by ancestor overflow hidden

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Setting `overflow: hidden` or `overflow-x: hidden` on any ancestor of a `position: sticky` element creates a scroll container that traps sticky positioning. Replace `overflow: hidden` with `overflow: clip` on ancestors or move the sticky element outside the overflow container.
Source Context: Web application layout with sticky header or sidebar inside a clipped wrapper
Evidence: Ancestors with `overflow: hidden` establish a new scrollport per CSS Positioned Layout, preventing `position: sticky` from sticking relative to the viewport.
