# Candidate: Synchronous Layout Animation
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid animating CSS variables (custom properties) that are tied to layout dimensions, as this triggers expensive paint and layout recalculations on every frame.
Source Context: Dynamic theming transition
Evidence: Animating a CSS variable used for padding caused severe jank because the browser could not offload the transition to the compositor thread.
