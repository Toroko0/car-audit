# Candidate: Heavy Data Encryption Computing Main Thread Stalls

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Executing CPU-intensive data transformations or encryption algorithms on the main UI thread freezes user interaction and animation frames. Offload heavy computations to dedicated Web Workers.
Source Context: Client-side data encryption and CSV parser worker
Evidence: Parsing a 20MB client-side CSV file froze the browser UI for 1.5 seconds, failing INP responsiveness targets.
