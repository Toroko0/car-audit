# Candidate: AudioContext Quota Exhaustion
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Reuse a single global AudioContext instance instead of creating a new one per sound, as browsers enforce a strict limit of 6 concurrent contexts.
Source Context: Web audio sound effects
Evidence: The application went completely silent after playing 6 notification chimes because the browser blocked further AudioContext creation.
