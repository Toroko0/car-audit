# Candidate: Excessive SVG Nodes
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Simplify complex vector illustrations and run them through SVGO before embedding them inline, as massive SVGs choke the DOM parser.
Source Context: Inline hero illustration
Evidence: An unoptimized SVG exported from Illustrator added 5,000 nodes to the DOM, doubling the initial render time.
