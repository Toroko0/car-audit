# Candidate: Blurry Canvas on Retina Displays
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Multiply the canvas internal `width`/`height` by `window.devicePixelRatio` and scale down via CSS to prevent blurry rendering on high-DPI screens.
Source Context: HTML5 Canvas drawing app
Evidence: Lines drawn on a Macbook Retina display looked incredibly fuzzy and pixelated compared to standard DOM elements.
