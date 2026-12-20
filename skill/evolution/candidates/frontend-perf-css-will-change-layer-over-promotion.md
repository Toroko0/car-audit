# Candidate: CSS Will-Change Property Layer Memory Over-Promotion

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Applying will-change transform indiscriminately across hundreds of DOM elements consumes GPU memory and degrades compositing performance. Apply will-change sparingly on active animation elements.
Source Context: Global CSS animation utility stylesheet
Evidence: Applying will-change to all card elements in a list consumed 500MB GPU memory on mobile browser.
