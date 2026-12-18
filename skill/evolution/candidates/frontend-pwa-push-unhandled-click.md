# Candidate: Unhandled Notification Click
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Implement `notificationclick` event listeners in the Service Worker to focus existing tabs or open specific URLs, otherwise clicking the notification does nothing.
Source Context: Service Worker push event
Evidence: Users clicked the "New Message" desktop notification, but it just dismissed itself and left them staring at their desktop.
