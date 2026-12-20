# Candidate: Composite Layer Explosion
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Do not abuse `translateZ(0)` or `will-change` on hundreds of elements simultaneously, as creating too many hardware composite layers exhausts GPU memory.
Source Context: List scrolling performance
Evidence: The mobile browser crashed entirely because the developer applied `will-change: transform` to all 2,000 items in a virtualized list.
