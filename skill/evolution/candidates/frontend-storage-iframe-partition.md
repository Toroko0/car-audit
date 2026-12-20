# Candidate: Partitioned Iframe Storage
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not rely on cross-origin iframes sharing localStorage with the top-level site, as modern browsers partition storage to prevent tracking.
Source Context: Embedded authentication widget
Evidence: Users were forced to log in repeatedly because Chrome partitioned the widget’s cookies and storage away from the main domain.
