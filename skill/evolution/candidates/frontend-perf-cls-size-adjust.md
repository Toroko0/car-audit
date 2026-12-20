# Candidate: Font Fallback CLS
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use the `size-adjust`, `ascent-override`, and `descent-override` CSS properties on `@font-face` declarations to match fallback fonts to web fonts and eliminate CLS.
Source Context: Custom typography loading
Evidence: When the custom font loaded, the paragraph height shrank by 10%, shifting all content down and ruining the Cumulative Layout Shift score.
