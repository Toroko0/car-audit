---
id: creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching
pillar: creative-and-media
subdomain: narrative-and-worldbuilding
tags: [interactive-fiction, branching, narrative-design, state-machine, agency]
---
# Domain Playbook: Interactive Fiction and Branching

*Covers: Choice-based games, visual novels, Twine/Ink scripts, RPG quest trees, and state-driven narratives.*

## Map
- **Topology Architecture**: Branch-and-bottleneck, gauntlet, hub-and-spoke, or quality-based narrative (QBN) structure.
- **State Variable Schema**: Flags, relationship meters, inventory items, and faction reputation bounds.
- **Choice Meaningful-Agency Loop**: Clear foreshadowing -> player choice -> immediate feedback -> delayed callback.
- **Writing Budget & Combinatorial Cap**: Node count per chapter and word-count multiplier across branches.
- **Soft-Lock & Dead-End Guards**: Fallback routes when required items, stats, or allies are missing.

## Simulate
1. **Combinatorial Explosion Math**: Check `Leaf Nodes = Branches^Depth` on unmerged trees. Enforce bottleneck convergence every 2-4 choices unless scope explicitly supports multiple ending branches; flag any unmerged > 3-tier split exceeding budget.
2. **Soft-Lock & Unreachable Node Hunt**: Walk the graph with worst-case choices (all checks failed, key item consumed/dropped, ally alienated). Verify 100% of main-path bottlenecks remain passable via alternate cost, fail-forward beat, or hint loop.
3. **False-Choice Audit**: Sample 10 consecutive choice menus. Flag choices where 2+ options route directly to identical text with zero state variable mutation or tone callback.
4. **Delayed Callback Verification**: For every major Act-1/Act-2 choice flagged as "remembered," verify at least 1 downstream scene explicitly reads that flag before credits roll.
5. **First-3-Minute Onboarding Check**: Measure clicks/words before the player's first meaningful choice. Flag any opening exceeding 400 words of passive exposition before player input.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Combinatorial Explosion | Every choice spawns unique unmerged subplots | Scope balloons 8x; late chapters ship unfinished |
| Fake Choice Illusion | A, B, and C print identical next-node dialogue | Player stops caring and clicks through blindly |
| Unwinnable Stat Gate | Check requires Stat >= 7 when max reachable is 6 | Player hits silent soft-lock hours into run |
| Ambiguous Choice Labels | Label says "Be honest" but triggers aggressive insult | Player feels tricked by UI tone mismatch |
| Orphaned State Flags | Script sets `saved_npc = true` never read again | Wasted engineering and broken player promises |
| Wall-of-Prose Nodes | Single screen holds 600+ words with 1 "Continue" link | Feels like a PDF instead of an interactive medium |

## Edge Cases
- **Fail-Forward Design**: Failed skill checks should advance the story via complication (alarm triggered, debt incurred, secret leaked) rather than locking progression or forcing save-scumming.
- **Replayability & Skip UX**: For multi-ending works, support chapter jump or read-text fast-forward so players don't re-read 80% unchanged prose to test Ending B.
- **Timed / Stress Choices**: Provide an accessibility toggle to disable countdown timers for motor/reading disabilities without breaking story state.

## Personas
- **Completionist Explorer**: Replays to test every branch, checks if choices actually alter outcomes.
- **Roleplay Purist**: Picks consistent moral/tone choices; infuriated by deceptive option labels.
- **Min-Max Optimizer**: Probes stat thresholds and soft-lock edge cases on suboptimal builds.
- **QA Graph Walker**: Tests unreachable nodes, unset variables, and missing fallback paths.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always write explicit default/fallback prose for `else` branches on multi-state conditions so unusual combinations never display empty lines or raw template variables.