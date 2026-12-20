# Candidate: History API Payload Limit
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not store massive objects or images in the HTML5 History API state object (`window.history.pushState`), as browsers enforce strict size limits (e.g., 640KB).
Source Context: Client-side routing state
Evidence: The application crashed silently on navigation because it tried to shove 2MB of cached JSON data into the browser history state.
