# Candidate: Overusing forwardRef
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Limit the use of `forwardRef` and `useImperativeHandle` to focus management, animations, or strict DOM measurements; prefer declarative state for component communication.
Source Context: Parent-child component communication
Evidence: The architecture became an unmaintainable web of imperative calls because the parent used refs to manually trigger methods on 15 child components.
