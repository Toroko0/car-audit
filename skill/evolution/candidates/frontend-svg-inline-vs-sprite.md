# Candidate: Repeated Inline SVGs
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use SVG sprite sheets (<use href="#icon">) instead of repeating inline SVG code for icons that appear multiple times in a list.
Source Context: Data table action buttons
Evidence: The HTML payload size reached 2MB because the 10KB edit icon SVG was inlined directly into 200 table rows.
