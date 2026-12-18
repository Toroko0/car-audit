# Candidate: Massive Event Listener Count
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use event delegation on parent containers instead of attaching thousands of individual click listeners to list items.
Source Context: Large interactive data table
Evidence: Rendering 5,000 rows with individual click handlers consumed massive memory and delayed the initial time to interactive.
