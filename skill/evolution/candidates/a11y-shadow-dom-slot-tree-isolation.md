# Candidate: Shadow DOM Slot Boundary ARIA Reference Isolation

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Referencing slotted element IDs from inside Shadow DOM roots via aria-labelledby or aria-describedby breaks accessible name resolution because ARIA ID references cannot cross Shadow DOM boundaries; pass accessible labels via host attributes or slotted label slots.
Source Context: Web component design system form field wrapper
Evidence: Screen reader failed to announce helper description for custom input element because aria-describedby ID was encapsulated inside shadow root.
