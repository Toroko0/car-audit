# Candidate: Synchronous Image Decode Main Thread Block
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Loading large images into DOM without decoding async blocks main thread rendering during image decode -> Add decoding async attribute to dynamic HTMLImageElement nodes.
Source Context: Media gallery component dynamically inserting high resolution image elements
Evidence: Synchronous image decoding on main thread causes noticeable UI jank and input delay when rendering image grids
