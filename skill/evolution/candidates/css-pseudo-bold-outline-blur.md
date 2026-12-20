# Candidate: CSS Pseudo Bold Outline Blur
Target: playbooks/creative-and-media/publishing/_index.md
Rule: Applying ont-weight: bold in CSS without loading the actual bold font binary forces browsers to render blurred synthetic (pseudo) bold outlines. Fix: Explicitly load true bold font files (@font-face with ont-weight: 700) to ensure crisp vector glyph rendering.
Source Context: styling digital publication typography for web browsers.
Evidence: Bold headlines appear blurry and smeared on high-resolution Retina displays because the browser stroked the regular font weight.
