# Candidate: Janky Margin Transitions
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Prioritize animating CSS transform and opacity properties; animating layout properties like margin or padding causes heavy browser repaints.
Source Context: Sidebar toggle animation
Evidence: Sliding the navigation menu open caused massive frame drops on older laptops due to constant layout recalculation.
