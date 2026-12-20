# Candidate: SSR Hydration ID Mismatch
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use a stable ID generation hook instead of Math.random to prevent React hydration errors.
Source Context: Dynamic form list
Evidence: React logged mismatch errors and remounted the entire DOM tree.
