# Candidate: Scroll Event Listener Non-Passive Touch Blocking

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Attaching touchstart or touchmove scroll event listeners without setting passive true forces the browser engine to wait for event completion before scrolling. Set passive true on non-canceling scroll listeners.
Source Context: Custom scroll handler and analytics event tracking hook
Evidence: Touch scroll on mobile device exhibited stuttering frame drops because touch listener blocked main thread compositor.
