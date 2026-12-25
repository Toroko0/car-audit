---
id: technology/games-and-interactive/core-loops-and-progression
pillar: technology
subdomain: games-and-interactive
tags: [core-loop, progression, pacing, soft-lock, retention]
file_types: []
---
# Domain Playbook: Core Loops and Progression

*Covers: Micro/macro loops, unlock pacing, soft-lock prevention, clean reset/retry friction, and endgame stagnation.*

## Map
- **Loop Hierarchy**: Map 30-second micro loop (act -> feedback -> reward), 15-minute session loop, and multi-day meta progression loop.
- **Unlock & Gating Graph**: Trace prerequisite dependencies (keys, abilities, tech trees, quests) as a directed graph from start to finale.
- **Failure, Retry & Save States**: Inspect checkpoint placement, death penalty severity, retry time-to-action, and campaign/run reset behavior.
- **Pacing & Mastery Curve**: Map new mechanics introduction rate, plateau/grind walls, and skill-expression vs raw stat checks.
- **Endgame & Replayability**: Check New Game+, prestige resets, procedural modifiers, and dead-end maxed-out states.

## Simulate
- **Retry Friction Timer**: Measure seconds from player death/fail screen back to active gameplay control; require `<= 3-5s` for high-retry precision loops (not 25s unskippable cutscenes!).
- **Soft-Lock Reachability Check**: Traverse progression DAG while intentionally (a) discarding/consuming key items early, (b) dying after triggering a one-way door/switch, (c) exhausting limited ammo/deck/currency; verify 0 unreachable victory states.
- **Grind-Wall Time Math**: Calculate XP/currency needed from Level N to N+1 divided by average yield/minute; flag exponential jumps > 2.5x per tier without new gameplay loops ("content cliff").
- **Clean Reset State Audit**: Trigger "Restart Run" / "Reset Save"; verify transient buffs, quest flags, cooldowns, and boss phases reset 100% cleanly without bleed-over.
- **Idle/AFK vs Active Parity**: Check whether passive waiting or trivial repetitive action out-earns core skilled play.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Consumable quest-lock | Player uses/sells unique quest item before puzzle door | Save file permanently soft-locked after 18 hours of play |
| High-friction death loop | 20s death animation + forced walk + dialogue before boss retry | Players quit out of boredom/frustration rather than boss difficulty |
| Stat-check wall masquerading as depth | Enemy HP/damage scales 10x; player must repeat trivial level 40x | Core loop turns into joyless chore |
| Unbounded vertical power creep | Early unlocks become completely obsolete 2 hours later | 80% of designed content/items sit unused in inventory |
| Dirty state on Retry | Boss keeps phase-2 music/enrage or player keeps debuff on restart | Unwinnable retry loop or bizarre visual/audio bugs |
| Infinite stun/turn lock | Enemy or player combo removes opponent agency indefinitely | Zero interactive counterplay; match outcome decided on turn 1 |

## Edge Cases
- **Auto-save inside lethal hazard**: Game auto-saves 0.5 seconds before fatal fall/poison tick with no previous slot fallback.
- **Deck-builder / roguelike exhausted draw**: Deck/hand/discard reaches 0 cards or 0 mana permanently with non-zero enemy HP and no pass-turn exit.
- **Mid-tutorial sequence break**: Speedrunner/curious player skips trigger box and arrives at gated boss without unlocking required dodge/dash ability.
- **Prestige reset regret**: Meta-prestige wipes rare seasonal cosmetics or paid unlocks alongside temporary run currency.

## Personas
- **Soft-Lock Sequence Breaker**: Sells quest items, jumps backwards out of arenas, and saves at 1 HP mid-fall.
- **Impatient Retry Player**: Dies 30 times on a hard encounter and quits if retry takes > 5 seconds or replays unskippable dialog.
- **Min-Max Grinder**: Finds the fastest 10-second loop to farm XP/loot and bypasses intended content if rewards aren't normalized.
- **Endgame Completionist**: Reaches max level and tests whether daily/weekly loops still offer meaningful goals.

## Line-Level & Implementation Checks
- **Unlock DAG acyclicity & key-item protection**: Trace every progression gate in the design doc/state table to verify key items cannot be sold/discarded/consumed before their gate opens and no circular unlock prerequisites exist.
- **Retry state-reset checklist**: Verify the "Restart Run / Retry Boss" spec explicitly enumerates every transient variable (HP, cooldowns, phase flags, music state, debuffs) that must reset to initial values.
- **Pacing & XP curve ratio**: Check every level-to-level XP/currency delta (`cost[N+1] / cost[N]`) against session yield/min to flag > 2.5x grind spikes lacking new mechanics.
- **Auto-save safety predicate**: Confirm auto-save triggers check `!player.inHazard && player.hp > 0 && !player.isFalling` so saves never lock in a lethal frame.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Core Loop Progression Pacing Hitting Flat Grind Wall**: Scaling late-stage upgrade costs exponentially while keeping quest reward payouts flat creates an abrupt mid-game stall where session momentum collapses. Balance progression curves against measured earn rates per session and introduce parallel horizontal unlocks to sustain meaningful goals.
- **Game Core Loop Inventory Trade Race Condition**: Exchanging items between player inventories across concurrent network threads without database-level atomic row locking enables item duplication exploits. Wrap item transfer logic in isolated database transaction locks.
- **Quest-Critical Items Sold Causing Progression Softlock**: Allowing players to sell, drop, or dismantle unique quest items before quest completion permanently softlocks story progression. Mark quest-required items as non-sellable and non-destructible, or provide an automatic vendor buyback or respawn fallback.
- **Live-Service Progression Relying on Punitive Daily Login Chores**: When core progression locks essential power behind strict 24-hour login streaks without catch-up mechanics, returning players feel permanently behind and churn; use weekly caps or rested-XP catch-up pools.
- Locking essential progression materials behind rigid twenty-four-hour login tasks transforms fun play into stressful obligation and triggers abrupt churn once a single streak breaks. Allow weekly banked quest pools and catch-up multipliers so returning players never feel permanently behind.
- Space progression milestones so every unlock introduces a meaningful new tactic, rule twist, or risk-reward tradeoff rather than purely flat percentage stat bumps. Linear number inflation without mechanical variety drives mid-game player fatigue.
- Resetting hard-earned streak counters straight to zero on a single missed day turns retention loops into punitive quitting points. Offer periodic freeze tokens or soft milestone ladders instead.
- Escalating numeric rewards exponentially without periodic prestige caps or fresh tactical verbs makes late-game upgrades feel hollow; tie progression milestones to new gameplay choices rather than raw stat inflation alone.
- Escalating upgrade costs sharply right after early rewards creates a pacing cliff that halts momentum before habits form. Smooth XP and currency curves using cohort drop-off telemetry from playtests.
- Awarding identical progression currency for passive repeat runs of trivial early stages incentivizes players to automate low-engagement grinding rather than mastering higher-tier content. Scale reward efficiency with challenge difficulty and cap low-tier repeatable payouts.
- Keeping a fixed flat XP requirement per level makes early levels sluggish while endgame tiers unlock effortlessly if rewards scale linearly with enemy strength. Calibrate piecewise exponential XP curves alongside periodic milestone unlocks that visibly change gameplay options.
- Allowing early-round winners to compound uncounterable economic or stat leads turns the second half of matches into foregone conclusions where trailing players forfeit early. Add modest comeback rubber-banding or objective bounties that reward skillful counterplay without erasing early advantages.
- Gating critical gear strictly behind independent low-probability rolls produces extreme bad-luck streaks that alienate loyal players. Add pseudo-random distribution or hard pity thresholds for essential progression drops.
- Accompany significant balance adjustments with a brief one-line design rationale explaining the intended health goal and alternate viable playstyles. Unexplained numerical nerfs amplify community backlash even when changes improve match fairness.
- Flooding players with low-value consumables and tight bag limits encourages repetitive discard routines or abandonment of the core loop rather than strategic choices. Add automatic material stacking, bulk salvage filters, and clear rarity sorting so session time stays focused on active play.
- Storing large lifetime XP totals as single-precision floating-point numbers causes small combat rewards to round down to zero past 16 million. Track cumulative progression in 64-bit integers and apply display formatting only at the UI layer.
- When daily or weekly reward resets rely on local server time without UTC normalization or daylight-saving handling, players across regions miss reset windows or receive duplicate claims. Anchor all progression cycle timestamps in UTC and compute rollover intervals using monotonic elapsed duration.
- Deducting progression currency locally before the server confirms an upgrade transaction permanently consumes resources or desyncs unlock state when a packet drops mid-commit. Use an atomic server-side transaction with an idempotency key and roll back pending client state on timeout.
- Writing every autosave event to one default slot allows a soft-locked or corrupted state to overwrite the player's last recoverable checkpoint on the next trigger. Rotate at least two rolling autosave slots alongside one manual restore point before irreversible progression gates.
- Storing cumulative currency, score, or XP counters in fixed 32-bit signed integers causes silent wrap-around to negative values once totals exceed 2,147,483,647 in long-running progression loops. Use 64-bit integer or safe-integer numeric types with explicit upper-bound clamping and boundary tests.
- Combining instant hazard damage zones with autosave respawn points that omit post-spawn invulnerability traps players in a fatal loop on reload; grant a brief recovery immunity window on respawn and relocate safe checkpoints outside active hazard volumes.
- When long-running economy inflation pushes player currency or score totals past the maximum 32-bit signed integer value, balances wrap negative and break store or progression checks; use 64-bit integer types or explicit saturation caps tested at the upper boundary.
- When an automatic checkpoint overwrites the single save slot immediately after a player enters an encounter with depleted health or supplies, reloading locks the player into an unwinnable loop. Trigger autosaves only at safe pre-encounter thresholds or retain at least one rolling backup slot.
- Letting background timers, stamina drain, or enemy patrols keep running by default during modal tutorial popups silently punishes players for reading instructions. Freeze simulation clocks and disable hazard damage whenever onboarding overlays hold focus.
- Storing rapidly inflating endgame currencies in signed 32-bit integers wraps balances negative once totals cross 2147483647, locking shops and upgrades. Use 64-bit integers with saturating arithmetic and enforce explicit upper wallet caps before adding rewards.
