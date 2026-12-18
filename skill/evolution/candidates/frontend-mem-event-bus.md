# Candidate: Dangling Event Bus Listeners
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always unregister callbacks from global Event Buses or Pub/Sub instances when the subscribing component is destroyed.
Source Context: Global toast notification bus
Evidence: Triggering a toast caused 50 duplicate messages to appear because unmounted components never removed their listeners.
