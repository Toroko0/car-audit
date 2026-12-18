# Candidate: Login Redirect Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Clear the "redirect_url" from local storage or URL parameters immediately after a successful authentication redirect to prevent infinite loops.
Source Context: Protected route wrapper
Evidence: Upon logging in, the user was bounced between the dashboard and the login page infinitely, crashing the browser tab.
