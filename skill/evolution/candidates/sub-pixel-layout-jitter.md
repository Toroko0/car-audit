# Candidate: Sub Pixel Layout Jitter
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Specifying fractional pixel dimensions (like 10.5px) or odd dimensions in centered flex layouts causes sub-pixel rasterization blur and visual jitter during CSS animations. Fix: Round all layout dimensions and margins to even integer pixel values or enforce an 8px/4px spatial grid system.
Source Context: rendering crisp SVG icons inside a fixed-width navigation sidebar.
Evidence: SVG icon vector lines appear blurry and shift 1px back and forth during hover transitions due to fractional sub-pixel flex alignment.
