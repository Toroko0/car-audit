# Candidate: Unhandled Audio Suspend
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Actively call `AudioContext.suspend()` when the browser tab loses visibility to conserve battery life and CPU on mobile devices.
Source Context: Web-based synthesizer
Evidence: The web app drained 20% of an iPhone's battery in the background because the AudioContext continued running silently.
