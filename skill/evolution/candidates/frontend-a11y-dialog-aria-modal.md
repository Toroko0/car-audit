# Candidate: Missing aria-modal Attribute
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Add `aria-modal="true"` and `role="dialog"` to modal containers to explicitly instruct screen readers to constrain reading to the modal content.
Source Context: Custom popup implementation
Evidence: Blind users were able to accidentally read content hidden behind the dark overlay because the screen reader didn't know it was a modal.
