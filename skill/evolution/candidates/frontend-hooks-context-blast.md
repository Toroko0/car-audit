# Candidate: Broad Context Re-renders
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Split monolithic Context providers into smaller, logically grouped contexts to prevent unnecessary re-renders of unrelated components.
Source Context: Global application provider
Evidence: Toggling the dark mode switch caused the heavy data visualization dashboard to entirely unmount and remount.
