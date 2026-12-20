# Candidate: Metric Definition Change Mid-Experiment Invalidates Cohorts
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Changing a primary KPI query or event filter mid-experiment mixes incompatible numerator definitions across early and late cohorts. Freeze metric definitions before launch or restart the analysis window with a versioned metric tag.
Source Context: Product experimentation platform tracking conversion metrics across active split tests
Evidence: Editing an event-filter clause halfway through a 14-day test causes an artificial step change in both variants and invalidates sequential p-values.
