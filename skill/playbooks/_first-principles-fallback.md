# Domain Playbook: Unfamiliar Domains (First-Principles Fallback)

Use when no other file in `playbooks/` matches the subject. Derive a custom playbook before Step 1:

1. **Purpose:** What outcome defines success?
2. **Actors:** Who operates, uses, maintains, or bears the cost?
3. **Flow:** What are the stages, inputs, outputs, and handoffs?
4. **Resources:** What time, money, attention, energy, or materials are consumed?
5. **State:** What changes and what must persist?
6. **Failure:** What breaks, how is it detected, and who pays?
7. **Standards:** What do practitioners treat as baseline good practice? (Verify via search if available rather than guessing.)
8. **Simulate:** Walk the flow as each actor and pull stress scenarios from `catalogs/stress-scenarios.md`.

State in Section 0 that the domain was handled via first principles and list the standards or assumptions relied upon.

## Learned Edge Cases
*(Cap: ≤12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
