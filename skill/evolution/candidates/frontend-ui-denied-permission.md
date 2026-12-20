# Candidate: Unhandled Denied Permissions
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Gracefully handle the Permissions API "denied" state by providing manual input fallbacks rather than failing silently.
Source Context: Push notification enrollment
Evidence: The settings toggle broke entirely for users who had globally blocked notifications at the browser level.
