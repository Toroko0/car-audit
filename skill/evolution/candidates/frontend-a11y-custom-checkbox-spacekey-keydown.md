# Candidate: Custom Checkbox Space Key Toggle Omission
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implementing custom checkbox components with click handlers but omitting Space key listener prevents keyboard interaction -> Handle keydown events for Space key to toggle checked state.
Source Context: Custom styled checkbox component in component design system
Evidence: Keyboard users focusing custom checkbox press Space key to select option but form state does not update
