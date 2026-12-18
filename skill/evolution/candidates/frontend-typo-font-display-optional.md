# Candidate: FOIT to FOUT Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use `font-display: optional` for heavy web fonts to tell the browser to abandon the custom font if it doesn't load instantly, completely preventing Layout Shifts.
Source Context: Hero heading typography
Evidence: The heading swapped from Arial to Roboto after 3 seconds, shifting the entire page down and causing the user to misclick an ad.
