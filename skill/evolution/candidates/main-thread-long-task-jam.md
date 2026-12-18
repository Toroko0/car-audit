# Candidate: Main Thread Long Task Jam
Target: playbooks/technology/software/frontend/web-performance.md
Rule: Executing massive monolithic JavaScript tasks that exceed 50ms on the main thread freezes UI responsiveness, ruining Interaction to Next Paint (INP) scores. Fix: Break long synchronous tasks into smaller micro-tasks using equestIdleCallback or yield control to the main thread using setTimeout(..., 0).
Source Context: processing a large JSON dataset client-side in a single-page web app.
Evidence: Clicking interactive UI buttons displays no visual feedback for 400ms because the main thread is locked in an expensive synchronous Array.map operation.
