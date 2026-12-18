# Candidate: ARIA Live Region Rapid Queue Truncation

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Updating aria-live region inner text rapidly without debouncing or queuing causes screen readers to drop preceding announcements before they finish speaking; debounce state notifications or append items into an accessible notifications log.
Source Context: Accessible UI component library live announcement region
Evidence: Screen reader announced second validation error toast while completely swallowing preceding critical form error notification.
