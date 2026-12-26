---
id: technology/games-and-interactive/ttrpg-campaigns-and-liveops
pillar: technology
subdomain: games-and-interactive
tags: [ttrpg, campaigns, liveops, encounter-balance, session-design]
file_types: []
---
# Domain Playbook: TTRPG Campaigns and LiveOps

*Covers: Session Zero safety/boundaries, encounter action economy, non-linear clues, spotlight sharing, and seasonal LiveOps cadence.*

## Map
- **Session Zero & Safety Tools**: Verify tone alignment, scheduling cadence, lines/veils, X-card/pause protocol, and absent-player handling.
- **Scenario & Clue Topology**: Trace investigation/plot nodes via the Three-Clue Rule (every critical bottleneck has >= 3 independent discovery paths).
- **Encounter & Action Economy**: Map monster/hazard count vs party actions/turn, rest/attrition pacing, and non-combat win/retreat conditions.
- **Spotlight & Agency Balance**: Audit combat vs social vs exploration share across classes/builds so no character sits passive for an hour.
- **LiveOps / West Marches / Season Cadence**: For ongoing multi-table or live campaigns, track faction clocks, canonical state log, and catch-up onboarding for new/returning players.

## Simulate
- **Action Economy Ratio Check**: Compare party actions/round vs enemy actions/round; a lone "boss" with 1 turn vs 5 PCs dies in 1.5 rounds unless given legendary actions/lair hazards/minions (`ratio >= 0.7:1`).
- **Single-Roll Bottleneck Audit**: Walk scenario assuming party fails every Perception/Persuasion roll; verify progress stalls only in cost/time/complication ("fail forward"), never a dead-end campaign lock.
- **Session Clock Pacing Math**: In a 180-min session (minus 20m recap/breaks = 160m play), budget 1-2 major scenes + 1 tactical encounter (`<= 60m`); flag 6-room dungeon crawls scheduled into a 3-hour slot.
- **Absent-Player / TPK Continuity Plan**: Simulate 2 players cancelling 2 hours before session or a Total Party Kill; verify flexible hook/backup roster keeps campaign alive cleanly.
- **New-Player Power Gap Check (LiveOps)**: If a Level 1 joiner enters a Level 7 guild/season, verify bounded accuracy, sidekick scaling, or tiered brackets prevent instant one-shot irrelevance.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Single-clue investigation gate | Crucial plot door opens only on DC 18 Investigation check | Party rolls 7; entire 3-hour session grinds to awkward halt |
| Solo boss vs 5-player nova | Single high-HP boss with 1 initiative turn | Crowd-controlled or burst-downed before acting twice |
| Pre-scripted "must-win" railroading | Players bypass villain via clever spell; GM forces scripted capture | Destroys player agency and trust in world consistency |
| Unbounded attrition mismatch | 1 combat/day lets long-rest casters dump max slots every fight | Casters overshadow martial characters by 3x output |
| LiveOps FOMO / burnout spiral | Weekly mandatory story events punish anyone missing 1 session | Core players burn out; returning players feel lost and quit |
| Unaligned table tone/boundaries | Grimdark betrayal or horror sprung on lighthearted table | Player discomfort/conflict forces sudden campaign collapse |

## Edge Cases
- **Split-party spotlight starvation**: Rogue scouts ahead for 45 real-time minutes while 4 other players watch silently.
- **Save-or-suck paralysis lock**: Player fails one Wisdom save at round 1 and sits out an entire 90-minute boss combat doing nothing.
- **LiveOps economy / magic-item inflation**: West Marches servers handing out unrestricted gold/artifacts break lower-tier tables within 2 months.
- **Scheduling death spiral**: Waiting for 100% of 6 adults to be free cancels 4 sessions in a row; set minimum quorum rule (e.g., play if `>= N-1` attend).

## Personas
- **Dice-Cursed Investigator**: Fails every skill check in Act 1 to test whether fail-forward clues keep the mystery moving.
- **5-Turn Alpha-Strike Party**: Dumps every daily cooldown on round 1 to expose solo-boss action economy collapse.
- **Creative Rule-Bender**: Uses utility spells (`Fly`, `Teleport`, `Speak with Dead`) to bypass linear dungeon walls.
- **Biweekly Busy Adult**: Misses every third session and needs a 3-minute recap + graceful drop-in hook without losing loot/XP parity.

## Line-Level & Implementation Checks
- **Three-Clue Rule per bottleneck**: Check every critical investigation node in the scenario outline has >= 3 independent discovery paths, including at least one non-roll/fail-forward path.
- **Action-economy ratio check**: Verify boss/solo encounters list legendary/lair actions or minions so `enemy_actions_per_round / party_actions_per_round >= 0.7`.
- **Session-time budget sum**: Sum estimated minutes per planned scene + tactical encounter (`<= 60m` each) + 20m recap/break and verify total fits within session slot.
- **Safety & quorum clauses**: Confirm Session Zero doc specifies Lines/Veils, X-card/pause trigger, and minimum player quorum (`>= N-1`) for running vs rescheduling.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Parsing ambiguous numeric event dates without an explicit standard format misassigns seasonal start windows across player regions. Always serialize and parse schedule timestamps in explicit ISO 8601 format with UTC offsets.
- Awarding progression currency exclusively for defeated enemies trains players to bypass diplomacy, stealth, and puzzle encounters in favor of unnecessary combat. Tie experience and milestone rewards to objective completion and meaningful choices so non-violent approaches remain equally viable.
- Launching a multi-month tabletop campaign without a brief session zero covering tone, attendance rules, and content boundaries invites mid-campaign friction or sudden player dropouts; align expectations and lines-and-veils before character creation.
- Combining time-limited seasonal currency discounts with refundable starter bundles allows players to convert promotional rebates into permanent premium currency through repeated buy-and-refund loops. Disable discount stacking on refundable packages and enforce atomic ledger reversal whenever a bundled purchase is refunded.
- Reverting a live seasonal event update without restoring a matching inventory and quest snapshot leaves players with orphaned tokens or duplicated rewards. Pair every scheduled content drop with a versioned state backup and tested rollback procedure before launch.
- Running standard turn-based combat encounters with seven or more participants multiplies downtime per turn and drags a single round past fifteen minutes. Cap active table rosters at four to six players or merge duplicate enemy stat blocks into shared squad turns.
- Stacking seasonal reward multipliers on long-running campaign accounts can overflow fixed-width currency or experience counters into negative balances or silently truncate payouts. Enforce saturating arithmetic caps, validate reward formulas against maximum stacked bonuses before release, and log capped deltas.
- Maintain a single one-page living document summarizing active house rules and errata referenced identically by players and game masters. Relying on verbal rulings from past sessions creates inconsistent mid-combat expectations.
- Scheduling live-service or episodic campaign events strictly on daily logins penalizes players who miss one week, driving permanent churn; offer weekly catch-up caps and evergreen archive rewards for returning participants.
- Nerfing popular weapons, abilities, or economies in patch notes without briefly explaining the underlying design goal and replacement options triggers unnecessary community anger. Pair every numeric adjustment with concise context summarizing the intended play balance.
- Balance tabletop boss fights using total enemy turns and terrain hazards alongside raw hit-point pools rather than pitting one solo monster against a full party. Outnumbered solo bosses get overwhelmed instantly by player action economy.
