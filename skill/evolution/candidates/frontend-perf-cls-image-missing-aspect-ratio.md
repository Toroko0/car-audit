# Candidate: Cumulative Layout Shift Image Missing Dimensions Layout Jump

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Rendering img elements without explicit width and height attributes or CSS aspect-ratio causes sudden layout jumps when images load. Define explicit width and height attributes or aspect-ratio styles.
Source Context: Responsive web image component and media grid
Evidence: Un-dimensioned images caused a Cumulative Layout Shift spike of 0.35 during page load.
