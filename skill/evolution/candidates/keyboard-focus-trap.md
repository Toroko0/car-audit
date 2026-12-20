# Candidate: Keyboard Focus Trap
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Opening a custom modal or dialog without managing the 	abindex constraints allows keyboard users to tab out of the modal into the obscured background UI, trapping them. Fix: Implement a focus trap utility that restricts the Tab key progression exclusively within the modal's DOM children until it is closed.
Source Context: implementing a custom promotional pop-up using standard div elements instead of <dialog>.
Evidence: A screen reader user is unable to close the modal because their keyboard focus has wandered into the hidden navigation bar behind the overlay.
