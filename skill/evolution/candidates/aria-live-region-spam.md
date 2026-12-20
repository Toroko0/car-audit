# Candidate: ARIA Live Region Spam
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Attaching ria-live="polite" or ssertive to highly volatile UI elements (like a countdown timer or a typing indicator) floods the screen reader with continuous, un-interruptible announcements. Fix: Restrict ARIA live regions to discrete, critical state changes (e.g., 'Form submitted successfully') and use ria-hidden="true" for rapid cosmetic updates.
Source Context: building an auction bidding page with a live updating 60-second countdown clock.
Evidence: The screen reader constantly interrupts the user by announcing every single second tick, preventing them from reading the actual product description.
