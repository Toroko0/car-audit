# Candidate: Modal Dialog Focus Trap Escape Keyboard Isolation Loss

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Opening modal dialogs without trapping keyboard focus allows users to tab into hidden background page elements. Implement explicit focus traps and restore focus on modal dismissal.
Source Context: Design system accessible modal dialog primitive
Evidence: Pressing Tab inside open modal dialog moved keyboard focus to obscured header links behind modal backdrop.
