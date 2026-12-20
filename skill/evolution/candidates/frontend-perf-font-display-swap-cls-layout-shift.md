# Candidate: Web Font Custom Display Swap CLS Layout Jump

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Using font-display swap without size-adjust metric matching on fallback fonts causes text layout shifts when custom web fonts finish loading. Use size-adjust and metric overrides on fallback font-face definitions.
Source Context: Web font loader and typography CSS stylesheet
Evidence: Swapping custom font after 2 seconds caused 3 lines of text to wrap onto a new line, triggering layout shift.
