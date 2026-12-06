---
id: technology/games-and-interactive/core-loops-and-progression
pillar: technology
subdomain: games-and-interactive
tags: [core-loop, progression, pacing, soft-lock, retention]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
