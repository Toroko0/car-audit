# Domain Playbook: Games & Interactive Experiences

*Covers: video games, tabletop/board games, co-op experiences, game design docs, and gamified systems.*

## Map
Core loop; player goals and verbs; economy (faucets and sinks for every resource); rules and precedence order; win/lose/fail states; player roles and interdependencies; onboarding; content progression; session length; platform/controls.

## Simulate
- **Play-through** onboarding (first 5 minutes), mid-game, and endgame as a new player.
- **Soft-lock hunt:** verify every reachable state has a legal path forward (no unwinnable dead ends from consumed items, downed teammates, or exhausted decks).
- **Dominant-strategy & exploit hunt:** look for one always-best move or infinite resource loops.
- **Economy balance:** sum faucets vs. sinks over a full session for inflation or starvation.
- **Multiplayer stress:** test disconnects, AFK players, griefing, skill mismatch, and missing critical roles.
- **Reset/retry hygiene:** verify clean state resets with zero unintended carryover.

## Typical Failures
Unclear goal in first minutes; solo-impossible mechanics in solo-capable modes; unresolved rule ties/simultaneous triggers; wall-of-text onboarding; repetitive loop by turn 5; progression that doesn't change decisions; opaque loss reasons.

## Edge Cases
Sequence-breaking speedrunner; accessibility needs (color-blindness, one-handed play, reading load); latency/disconnect mid-turn; minimum vs. maximum player counts; player skipping tutorial; viral online exploit.

## Personas
Brand-new player; min-max optimizer; confused co-op teammate; griefer.

## Learned Edge Cases
*(Cap: ≤12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
