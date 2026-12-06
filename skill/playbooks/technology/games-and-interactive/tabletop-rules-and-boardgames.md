---
id: technology/games-and-interactive/tabletop-rules-and-boardgames
pillar: technology
subdomain: games-and-interactive
tags: [boardgames, tabletop, rulebook, timing-rules, playtesting]
---
# Domain Playbook: Tabletop Rules and Boardgames

*Covers: Rulebook structure, setup/teardown ergonomics, timing & precedence rules, edge-case tiebreakers, component caps, and runaway-leader checks.*

## Map
- **Rulebook Flow & Reference**: Check component list, setup diagram, goal/end-condition upfront, turn structure, and back-cover player aid.
- **Turn & Timing Priority Stack**: Map simultaneous effects, triggered abilities ("when" vs "instead"), and explicit conflict precedence ("card text overrides rulebook").
- **Resource & Component Limits**: Verify whether cubes/cards/tiles are strictly component-limited or infinite, and deck reshuffle / exhaustion rules.
- **Player Count Scaling**: Check board scaling, hand limits, and 2-player vs max-player balance adjustments (e.g., dummy player or blocked spaces).
- **End-Game & Tiebreakers**: Audit trigger condition (immediate end vs finish current round), final scoring checklist, and deterministic tiebreaker cascade.

## Simulate
- **Blind Rulebook Cold-Start**: Hand box + rulebook to 3 players with zero designer present; track setup time (flag > 15 min) and count every rule lookup ambiguity in Round 1.
- **Timing Collision Stress Test**: Put two conflicting "instead of drawing" / "whenever an opponent gains" cards in play simultaneously; verify rulebook resolves stack order unambiguously.
- **Component & Deck Exhaustion Math**: Calculate max tokens/cards drawn across worst-case 4-player stalling game; verify rulebook specifies reshuffle vs empty-supply behavior (no silent soft-lock!).
- **Kingmaker & Runaway-Leader Check**: Simulate Player A pulling +40% ahead at midpoint (50% turns); verify catch-up mechanics or hidden scoring prevent 60 minutes of foregone-conclusion tedium.
- **Colorblind & Table-Reach Ergonomics**: Check card text legibility at 60cm across table, iconography alongside player colors, and total table footprint (`<= 90cm x 150cm` standard).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Buried rule in flavor/glossary | Crucial restriction hidden in example caption or appendix | 80% of tables play the game wrong and blame balance |
| Undefined simultaneous timing | Two players trigger "at start of round" effects together | Table stalls arguing over resolution order |
| Unbounded supply assumption | Players run out of gold/action cubes mid-game | Unclear whether gain fails or uses makeshift pennies |
| Brutal player elimination at min 20 | Player knocked out early in a 2-hour boardgame | Eliminated player sits bored for 90 minutes |
| Ambiguous "round finish" trigger | Rule says "game ends when deck empties" without specifying round end | Final player gets extra/fewer turns, distorting win rates |
| Unreadable player colors only | Red/green/brown cubes with identical shapes on dark board | Colorblind players cannot track board state or score |

## Edge Cases
- **Shared tie on all listed tiebreakers**: Final tiebreaker says "most gold" and players still tie; needs "shared victory" explicit rule.
- **Empty discard AND empty draw pile**: Player draws 3 cards when both deck and discard hold only 1 card total.
- **2-player zero-sum stall**: Both players pass repeatedly waiting for the other to commit; needs forced clock or pass-end trigger.
- **Card sleeve / box insert fit**: Deluxe/sleeved cards no longer fit in tray, or tokens spill every time box stands vertical.

## Personas
- **Rulebook Lawyer**: Reads every word literally ("'choose an opponent' — can I choose myself if empty?") to expose pronoun and scope bugs.
- **Cold-Start Table Host**: Unboxes and teaches 4 tired friends on Friday night; abandons game if setup + teach exceeds 25 minutes.
- **Edge-Case Combo Breaker**: Plays three triggered reaction cards onto the same event to break missing stack/priority rules.
- **Colorblind / Low-Light Player**: Plays under warm dining-room lighting and needs distinct silhouettes/symbols on every token.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
