# Candidate: Monolithic State Slices
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Break massive global state objects into smaller, independent stores or slices to prevent unrelated updates from triggering widespread component evaluation.
Source Context: Global application store
Evidence: Typing a single character in the chat input caused the heavy 3D map component to re-render because they shared the same monolithic state store.
