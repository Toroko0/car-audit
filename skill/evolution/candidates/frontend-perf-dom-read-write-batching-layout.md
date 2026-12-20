# Candidate: Forced Synchronous Layout Thrashing
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Interleaving DOM layout reads like offsetTop with DOM writes inside loops causes forced synchronous reflow -> Batch all DOM geometry reads before performing DOM mutation writes.
Source Context: Dynamic layout calculation function adjusting element heights during scroll
Evidence: Browser triggers synchronous layout computation for every loop iteration, dropping frame rates below 60fps
