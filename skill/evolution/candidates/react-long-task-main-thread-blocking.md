# Candidate: React Long Task Main Thread Blocking

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Rendering a large unvirtualized list in React blocks the main thread, causing degraded Interaction to Next Paint (INP) and frozen UI. Implement virtualized lists using windowing libraries or apply chunked rendering techniques.
Source Context: React Components
Evidence: Heavy list rendering in React pauses the event loop, causing visual stutter and delayed click responses.
