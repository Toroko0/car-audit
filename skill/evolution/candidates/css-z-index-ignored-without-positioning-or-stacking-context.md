# Candidate: CSS z-index ignored on position static elements

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Applying `z-index` to an element with default `position: static` outside a flex or grid container has no effect because `z-index` only applies to positioned elements and flex or grid items. Add `position: relative` when layering static elements.
Source Context: Web UI overlay or dropdown stacking order bug
Evidence: Per CSS2/CSS Positioned Layout, `z-index` applies only to positioned elements (`relative`, `absolute`, `fixed`, `sticky`) or flex/grid children.
