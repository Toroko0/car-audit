# Candidate: Costly Worker Serialization
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Be aware that passing massive objects to Web Workers involves structured cloning, which blocks the main thread; use Transferable Objects (like ArrayBuffer) when possible.
Source Context: Web Worker data processing
Evidence: Sending a 50MB JSON array to the background worker actually froze the UI for 300ms during the cloning phase.
