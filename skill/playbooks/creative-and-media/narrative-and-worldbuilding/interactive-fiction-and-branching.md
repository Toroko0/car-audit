---
id: creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching
pillar: creative-and-media
subdomain: narrative-and-worldbuilding
tags: [interactive-fiction, branching, narrative-design, state-machine, agency]
file_types: ["*.ink", "*.twee", "*.tw", "*.yarn", "*.json"]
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

## Line-Level & Implementation Checks
- **Choice-Label vs. Outcome Alignment**: Check every choice string against its immediate target node's first 2 lines; flag tone whipsaws where a polite label triggers hostile dialogue.
- **Variable Initialization & Bounds**: Verify every state variable (`VAR`, `<<set>>`, JSON key) has an explicit default value at startup and clamped min/max bounds on increments/decrements.
- **Fallback `else` Branch Coverage**: Inspect every conditional text block (`{cond: ... | ...}`, `<<if>>...<<else>>`) to confirm a non-empty fallback exists so edge-case states never render blank lines or raw template syntax.
- **Dead Knot / Broken Divert Audit**: Verify 100% of `-> target`, `[[Passage]]`, and `<<goto>>` targets exist, and every non-ending node has at least one valid outgoing choice or divert.
- **Node Word-Count Ceiling**: Flag single passages/nodes exceeding 250-350 words without a break, choice, or interactive beat on mobile/VN viewports.

## Verification Commands
```bash
# Compile & validate Ink scripts (flags broken diverts, unused knots, syntax errors)
inklecate -c story.ink

# Compile Twine/Twee3 stories and check for missing passages
tweego -o /tmp/story-check.html src/

# Validate JSON dialogue/state trees and check for unreferenced variable names
jq empty dialogue/*.json
rg -n '\{\{.*\}\} 2>/dev/null |<<set |VAR ' src/ || true
```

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always write explicit default/fallback prose for `else` branches on multi-state conditions so unusual combinations never display empty lines or raw template variables.
- **Branching Fiction Choices Offering Cosmetic Illusion Only**: Presenting dramatic player choices that converge onto identical next-paragraph prose with zero change in tone, relationship state, or future options breaks reader trust in interactivity. Acknowledge every meaningful choice immediately in reaction text and track durable state callbacks downstream.
- **Branching Narrative Dead-Ends From Unchecked State Flags**: Gating downstream dialogue choices on combinations of boolean story flags without a fallback branch creates silent dead-ends where players exhaust options and cannot advance the scene. Validate reachability across flag states and always author an unconditional default exit node.
- **Branching Narrative Without Convergence Bottlenecks**: When an interactive story branches exponentially without periodic state-tracked convergence nodes, writing and QA scope explode before completion; use foldback bottlenecks with state flags to preserve agency sustainably.
- **Interactive Narrative Choice Tree Orphan Node Deadend**: When designing branching interactive narrative scripts, omitting return transitions on non-fatal choice branches leaves narrative state locked in orphan dead-ends; run graph traversal linting to ensure every branch reaches a valid outcome node.
- **Branching Dialogue Deadlock**: Validate state variable prerequisites on branching dialogue choices to prevent unhandled narrative lockouts and soft-locks.
- **Combinatorial Branching Explosion in Interactive Fiction**: Allowing every minor player choice to spawn an independent unmerged story branch causes exponential content explosion that exhausts writing budgets. Route choices through bottleneck convergence nodes and tracked state variables.
- Writing divergent response options whose underlying phrasing flips abruptly between snarky, timid, and formal jars readers out of character immersion. Keep core voice invariants stable across branches while varying emotional stance, tact, and risk tolerance intentionally.

