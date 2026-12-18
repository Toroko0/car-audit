# Candidate: Unhandled Background Sync Failures
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Implement fallback logic or user notifications for Background Sync tasks, as the OS may terminate the Service Worker before the sync completes.
Source Context: Offline form submission via Background Sync
Evidence: The user assumed their offline report was sent, but the background sync failed silently due to OS battery constraints.
