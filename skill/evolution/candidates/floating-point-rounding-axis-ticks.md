# Candidate: Floating-point rounding on axis ticks

Target: playbooks/creative-and-media/visual-and-design/data-visualization-and-infographics.md
Rule: Auto-generating decimal chart ticks from binary floats creates labels like 0.30000000000000004 or duplicate rounded values that mislead readers on narrow scales. Format axis ticks with fixed decimal precision matched to metric significance and verify step uniqueness.
Source Context: Automated executive dashboards and scientific summary charts
Evidence: Binary floating-point representation cannot express many base-ten fractions exactly, requiring explicit decimal rounding when rendering numeric labels.
