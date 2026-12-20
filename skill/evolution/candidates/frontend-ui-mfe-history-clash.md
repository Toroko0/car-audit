# Candidate: Browser History Collision
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure microfrontends share a single synchronized routing instance or use memory routers for child apps to prevent browser history manipulation clashes.
Source Context: React and Vue co-existing apps
Evidence: Clicking the back button required two clicks because both the host app and the child app pushed identical states to the window history.
