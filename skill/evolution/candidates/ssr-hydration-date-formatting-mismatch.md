# Candidate: SSR Hydration Date Formatting Mismatch
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Guard dynamic client-only state such as localized date formatting or random IDs during server-side rendering to prevent React hydration mismatch warnings and UI text flickering.
Source Context: Server-side rendered web UI displaying dynamic timestamps
Evidence: Server rendered timestamps in UTC while client hydrated in local timezone, producing a React hydration error and visual text flashing on page load.
