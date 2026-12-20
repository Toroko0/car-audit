# Candidate: Lazy Chunk Load Error
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Catch dynamic import() errors to force a hard page reload when old JS chunks are deleted during a new deployment.
Source Context: React Router lazy loading
Evidence: Users navigating to a new route saw a blank screen because the requested chunk hash no longer existed on the CDN.
