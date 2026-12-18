# Candidate: Unsubscribed Observables
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use takeUntil or explicit unsubscribe() patterns on long-lived RxJS observables to prevent memory leaks in Single Page Applications.
Source Context: Reactive UI data stream
Evidence: The application accumulated hundreds of active WebSocket subscriptions in memory over a long user session.
