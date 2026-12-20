# Candidate: Window UnhandledRejection Event Unhandled API Error Crash

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Failing to attach catch handlers or try-catch blocks to floating async promises triggers unhandled rejection events that can break error tracking and UI state. Register global unhandledrejection listeners.
Source Context: Global window error and async rejection handler
Evidence: Unhandled API promise rejection in background analytics sync caused global error boundary crash.
