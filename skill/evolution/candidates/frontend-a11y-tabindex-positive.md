# Candidate: Positive Tabindex Usage
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Avoid using tabindex values greater than 0, as they break the logical, predictable reading order of the document.
Source Context: Custom floating widget
Evidence: Using tabindex=1 forced users to jump to the bottom of the page before focusing the main content.
