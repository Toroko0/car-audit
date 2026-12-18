# Candidate: Stale-While-Revalidate Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure stale-while-revalidate strategies in Service Workers do not trigger infinite network loops for missing (404) assets.
Source Context: Service worker fetch handler
Evidence: A missing font file caused the service worker to rapidly and infinitely ping the server, effectively DDoS-ing the backend.
