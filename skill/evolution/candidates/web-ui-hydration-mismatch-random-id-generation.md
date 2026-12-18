# Candidate: Hydration Mismatch from Random ID Generation

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When generating unique IDs for accessibility attributes (like aria-labelledby) in server-rendered applications, use a stable ID hook (like React useId); otherwise, generating random IDs with Math.random during render causes the server HTML to differ from the client HTML, triggering a hydration mismatch error and forcing a slow client-side re-render.
Source Context: Server Side Rendering framework UI components
Evidence: The React application threw Text content did not match errors and flashed unstyled content because input element IDs generated on the server differed from those generated on the client during hydration.
