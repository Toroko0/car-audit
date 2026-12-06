# Domain Playbook: Prompts, Specs & Build Instructions

*Covers: AI prompts, agent skills, PRDs, technical specifications, rubrics, and build briefs.*

## Map
Role/audience; goal; inputs; hard constraints vs. preferences; output schema; examples; acceptance criteria; precedence rules for conflicts; explicit out-of-scope boundaries; non-functional requirements (offline, performance, security, localization, accessibility, persistence/migration).

## Simulate
Walk the spec as three distinct implementers:
- **Literal reader:** follows exact wording; exposes ambiguous quantifiers, undefined terms, and rule collisions.
- **Lazy reader:** does the minimum that technically passes; exposes gameable or missing acceptance criteria.
- **Creative reader:** fills every unspecified gap with assumptions; exposes hidden decision points that cause drift from intent.

Then verify: goal-to-requirement-to-test traceability; conflict precedence; numeric/format precision (rounding, units, currencies, defaults, sorting); missing non-functional specs; structural salience (buried rules, contradictory examples); objective pass/fail verifiability.

## Typical Failures
Vague adjectives ("clean", "fast", "intuitive") acting as requirements; undefined edge-case behavior; conflicting rules with no precedence; hidden scope creep; examples violating stated rules; missing acceptance criteria; over-specifying *how* instead of *what*.

## Edge Cases
Implementer misses one paragraph; two implementers read one sentence differently; mid-build requirement change; future maintainer never saw the original prompt.

## Personas
Literal executor; minimal-effort executor; QA engineer writing tests strictly from the spec; future maintainer.

## Learned Edge Cases
*(Cap: ≤12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
