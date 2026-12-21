# Candidate: Brand Identity Guides Omit Typography Fallback Webfont Stack
Target: playbooks/creative-and-media/visual-and-design/brand-identity-and-style-guides.md
Rule: Specify explicit system fallback fonts with matched x-heights inside every brand style guide alongside licensed primary web fonts. Unmatched fallbacks cause dramatic layout shifts while custom fonts load or fail offline.
Source Context: Corporate site specifying a single licensed display font with zero fallback stack
Evidence: Slow connections flashed jarring reflows until metric-matched fallback stacks stabilized rendering.
