# Candidate: Stale Route Parameters
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Add route parameters (e.g., ID) to component dependency arrays (useEffect) to ensure data re-fetches when navigating between items of the same type.
Source Context: User profile view
Evidence: Clicking a link from User A's profile to User B's profile updated the URL, but the screen continued displaying User A's data.
