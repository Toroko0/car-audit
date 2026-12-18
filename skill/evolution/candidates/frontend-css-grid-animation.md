# Candidate: Grid Track Animation Jank
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid animating CSS grid track sizes (`grid-template-columns`) directly, as this forces heavy layout recalculations; animate `transform` instead.
Source Context: Sidebar toggle layout
Evidence: Animating the sidebar width via grid column fractions caused severe stuttering and dropped frames on low-end Android devices.
