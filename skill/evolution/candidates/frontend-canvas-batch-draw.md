# Candidate: Excessive Canvas Draw Calls
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Batch Canvas API draw calls (e.g., using a single beginPath() for multiple lines) to drastically reduce CPU overhead.
Source Context: Canvas drawing application
Evidence: Rendering 1,000 dots dropped framerates to 15fps because beginPath() and stroke() were called inside the loop for every dot.
