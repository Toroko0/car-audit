# Candidate: Lost Pointer Capture
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use setPointerCapture on drag start to ensure fast mouse movements do not slip off the draggable element and cancel the interaction.
Source Context: Custom slider input
Evidence: Users moving the mouse quickly caused the drag event to drop prematurely when the cursor left the 10px handle.
