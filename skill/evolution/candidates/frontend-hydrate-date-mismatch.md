# Candidate: Timezone Hydration Error
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Never render localized dates, times, or timezone-dependent formatting directly on the server, as the client browser timezone will inevitably cause a hydration mismatch.
Source Context: SSR Next.js application
Evidence: The server rendered "10:00 AM" (UTC), but the client browser hydrated "05:00 AM" (EST), causing React to throw a mismatch error and redraw the DOM.
