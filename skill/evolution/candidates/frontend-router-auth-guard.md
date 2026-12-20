# Candidate: Client-Side Auth Guard Bypass
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not rely on client-side route guards for security. Always verify the session and permissions on the server before rendering sensitive data.
Source Context: Admin dashboard routing
Evidence: An attacker bypassed the React Router `RequireAuth` wrapper by modifying local state, exposing the admin UI (though API calls failed).
