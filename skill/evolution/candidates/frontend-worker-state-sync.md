# Candidate: Web Worker State Desync
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Implement robust message passing and unique message IDs to ensure the UI state stays perfectly synchronized with asynchronous worker results.
Source Context: Image processing worker
Evidence: The user uploaded Image A, then quickly uploaded Image B. The worker finished Image A last and overwrote Image B on the screen.
