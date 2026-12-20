# Candidate: ARIA Live Region Assertive Announcement Interrupt Preemption

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Using aria-live assertive for non-critical notification toasts interrupts active screen reader speech output prematurely. Use aria-live polite for standard notifications and reserve assertive for critical system alerts.
Source Context: Accessibility toast notification region component
Evidence: Low-priority background sync notification cut off active screen reader reading of main article text.
