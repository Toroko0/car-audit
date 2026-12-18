# Candidate: Scroll Handler Thrashing
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Batch DOM reads (like `offsetHeight`) and writes (like `style.height`) using `requestAnimationFrame` inside scroll event listeners to avoid layout thrashing.
Source Context: Parallax scrolling effect
Evidence: The page scrolled at 10fps because the handler read a layout property and immediately wrote a style property in a tight loop.
