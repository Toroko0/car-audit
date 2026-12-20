# Candidate: Focus on Visually Hidden Element
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Ensure that elements with `opacity: 0` or visually hidden using clip patterns are also removed from the tab sequence using `tabindex="-1"`.
Source Context: Animated dropdown transition
Evidence: Keyboard users tabbed into invisible links that were fading out, confusing them and causing accidental navigations.
