# Candidate: Broken Roving Tabindex
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implement the roving tabindex pattern correctly for custom widgets (like toolbars or grids) by updating `tabindex="0"` on the active element and `-1` on others.
Source Context: Custom ARIA toolbar
Evidence: Screen reader users were forced to tab 15 times to get past the formatting toolbar because every button was focusable.
