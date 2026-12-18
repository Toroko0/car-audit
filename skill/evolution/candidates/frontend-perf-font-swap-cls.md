# Candidate: Font Swap Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use size-adjust, ascent-override, and descent-override in CSS @font-face to match the fallback font dimensions with the custom web font.
Source Context: Web font loading strategy
Evidence: When the custom font finally loaded, the paragraph grew by 2 lines, pushing the button down and causing a misclick (CLS).
