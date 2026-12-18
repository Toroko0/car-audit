# Candidate: Unclosed WebSocket on Unmount
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Explicitly close WebSockets and clear active intervals when a component unmounts to free up network and CPU resources.
Source Context: Real-time notification bell
Evidence: Navigating back and forth created 50 redundant WebSocket connections per user, crashing the backend server.
