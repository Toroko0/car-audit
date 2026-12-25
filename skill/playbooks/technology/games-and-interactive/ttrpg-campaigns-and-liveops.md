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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **TTRPG LiveOps Campaign Progress Invalidation**: Updating seasonal liveops campaign event rewards without backward-compatible save state migration resets ongoing player quest progress. Version campaign progress schemas and write non-destructive state migrators.
- **Single-Check Bottleneck Stalling TTRPG Investigations**: Gating mystery or campaign progression behind a single hidden skill check or one NPC dialogue stalls the session whenever dice fail. Include at least three independent clues per conclusion and never lock mandatory progression behind a binary roll.
- Nerfing popular weapons, abilities, or economies in patch notes without briefly explaining the underlying design goal and replacement options triggers unnecessary community anger. Pair every numeric adjustment with concise context summarizing the intended play balance.
- Resuming episodic tabletop campaigns without a brief shared recap breaks narrative continuity after missed weeks. Open each session with a two-minute player-led summary of last choices and immediate goals.
- Starting multi-month tabletop campaigns without explicit alignment on scheduling absence rules, tone, and player boundaries invites abrupt mid-campaign fallout. Run a structured session zero checklist before play begins.
- Scheduling live-service or episodic campaign events strictly on daily logins penalizes players who miss one week, driving permanent churn; offer weekly catch-up caps and evergreen archive rewards for returning participants.
- Running long multi-session tabletop campaigns without a shared persistent world-state log loses track of faction reputations, defeated NPCs, and unlocked clues between breaks. Maintain a concise session-end state ledger updated collaboratively before closing each table.
- Align tone boundaries, content safety lines, scheduling cadence, and lethality expectations in a dedicated Session Zero before launching ongoing tabletop campaigns. Unstated expectations fracture table chemistry mid-campaign.
- Burying unresolved NPC promises inside sprawling chronological transcripts causes forgotten threads and contradicting rulings mid-campaign. Maintain a concise one-page active hooks and NPC index.
- Launching a multi-month tabletop campaign without a brief session zero covering tone, attendance rules, and content boundaries invites mid-campaign friction or sudden player dropouts; align expectations and lines-and-veils before character creation.
- Launching a multi-month tabletop roleplaying campaign without aligning on tone, scheduling absence rules, and safety boundaries creates abrupt player dropoffs when expectations collide mid-arc. Run a structured session-zero covering themes, absenteeism rules, and clear check-in tools before rolling dice.
- Balance tabletop boss fights using total enemy turns and terrain hazards alongside raw hit-point pools rather than pitting one solo monster against a full party. Outnumbered solo bosses get overwhelmed instantly by player action economy.
- Maintain a single one-page living document summarizing active house rules and errata referenced identically by players and game masters. Relying on verbal rulings from past sessions creates inconsistent mid-combat expectations.
- Combining time-limited seasonal currency discounts with refundable starter bundles allows players to convert promotional rebates into permanent premium currency through repeated buy-and-refund loops. Disable discount stacking on refundable packages and enforce atomic ledger reversal whenever a bundled purchase is refunded.
- When a tabletop encounter scales enemy hit points linearly at high party levels without adjusting turn speed, combat duration spikes past a normal session boundary into multi-hour attrition. Cap solo boss HP pools and add escalating hazard phases or moral retreat triggers.
- Parsing ambiguous numeric event dates without an explicit standard format misassigns seasonal start windows across player regions. Always serialize and parse schedule timestamps in explicit ISO 8601 format with UTC offsets.
- Reverting a live seasonal event update without restoring a matching inventory and quest snapshot leaves players with orphaned tokens or duplicated rewards. Pair every scheduled content drop with a versioned state backup and tested rollback procedure before launch.
- Scheduling episodic event resets using a single local clock without UTC timestamps cuts off players in distant time zones before advertised deadlines and breaks daylight-saving transitions. Publish all campaign reset windows in ISO-8601 UTC with automatic local display conversion.
- Awarding progression currency exclusively for defeated enemies trains players to bypass diplomacy, stealth, and puzzle encounters in favor of unnecessary combat. Tie experience and milestone rewards to objective completion and meaningful choices so non-violent approaches remain equally viable.
- When campaigns omit a default rule for missing players, tables stall debating whether to cancel or risk an absent character's death. Document an explicit standby policy during setup specifying whether absent characters fade into the background or remain immune to lethal harm.
- Resolving ambiguous mechanics verbally during play without recording the decision creates conflicting expectations when the same edge case recurs weeks later. Write every temporary ruling into a shared dated changelog and confirm or revise it before the next session begins.
- Stacking seasonal reward multipliers on long-running campaign accounts can overflow fixed-width currency or experience counters into negative balances or silently truncate payouts. Enforce saturating arithmetic caps, validate reward formulas against maximum stacked bonuses before release, and log capped deltas.
- Rewinding an earlier campaign session to undo a party defeat without updating downstream faction progress clocks leaves world threats out of sync with player expectations. Audit and annotate every active clock and NPC state note immediately after any continuity rollback.
- When a tabletop adventure omits a simple world clock or faction timeline, players safely take full recovery rests after every skirmish and trivialize planned resource tension. Track elapsed days on a visible shared calendar with mild consequences for prolonged delays.
- Running standard turn-based combat encounters with seven or more participants multiplies downtime per turn and drags a single round past fifteen minutes. Cap active table rosters at four to six players or merge duplicate enemy stat blocks into shared squad turns.
