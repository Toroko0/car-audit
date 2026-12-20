# Candidate: ARIA Live Assertive Announcement Spam
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Avoid setting `aria-live="assertive"` on frequently updating UI regions (such as keystroke counters or live feeds), as assertive politeness interrupts screen reader speech immediately; use `polite` instead.
Source Context: Real-time notification toast component in design system
Evidence: Every incoming chat message set `aria-live="assertive"`, causing the screen reader to constantly interrupt itself mid-sentence and preventing users from reading page content.
