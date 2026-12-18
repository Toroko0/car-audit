# Candidate: Universal Selector Performance
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid using the universal selector (*) inside deeply nested CSS rules to prevent severe layout recalculation performance hits.
Source Context: Legacy application stylesheet
Evidence: Scrolling was extremely slow on mobile because the browser had to calculate a nested universal selector for 10,000 DOM nodes.
