# Candidate: Orphaned Web Workers
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always explicitly call `worker.terminate()` when the associated component unmounts to prevent background threads from accumulating and leaking memory.
Source Context: Temporary calculation worker
Evidence: Navigating through the app spawned 20 active Web Workers that ran endlessly in the background, consuming all system RAM.
