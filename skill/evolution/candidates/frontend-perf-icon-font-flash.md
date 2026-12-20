# Candidate: Icon Font Flash of Unstyled Text
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use SVG icons instead of icon fonts (like FontAwesome) to prevent showing bizarre Unicode characters or empty boxes while the font file downloads.
Source Context: UI icon rendering
Evidence: On slow connections, users saw weird Chinese characters in the navigation bar for 2 seconds before the icon font finally loaded.
