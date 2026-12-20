# Candidate: Synchronous matchMedia Reads
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use event listeners on `window.matchMedia` rather than evaluating it synchronously in tight loops or render cycles to detect viewport changes efficiently.
Source Context: JavaScript driven responsive layout
Evidence: Evaluating `matchMedia` on every single React render severely degraded performance on mobile devices.
