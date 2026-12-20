# Candidate: CSS flex child overflows without min-width zero

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Placing long text or `text-overflow: ellipsis` inside a CSS flex child without `min-width: 0` fails to shrink because flex items default to `min-width: auto`, overflowing the container. Add `min-width: 0` on the flex child to allow truncation.
Source Context: Responsive card or table row layout using Flexbox
Evidence: Per the CSS Flexbox specification, `min-width: auto` prevents flex items from shrinking below their minimum content size unless overridden.
