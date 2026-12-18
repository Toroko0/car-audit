# Candidate: Focus Loss on DOM Removal
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Actively move focus to a logical adjacent element or fallback container before removing the currently focused element from the DOM.
Source Context: Dynamic list deletion
Evidence: A keyboard user deleted a list item, causing focus to reset to the top of the document body, forcing them to navigate the entire page again.
