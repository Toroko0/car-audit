# Candidate: Excessive Save/Restore
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid heavily nested `context.save()` and `context.restore()` calls in critical render loops; manually reverse transformations (e.g., `translate(-x)`) for better performance.
Source Context: Complex canvas transformations
Evidence: Profiling revealed that 30% of the CPU time in the render loop was spent just pushing and popping the canvas state stack.
