---
id: creative-and-media/narrative-and-worldbuilding/tabletop-rpg-campaigns-and-encounters
pillar: creative-and-media
subdomain: narrative-and-worldbuilding
tags: ["tabletop-rpg", "campaign-prep", "encounters", "session-zero", "gm-notes"]
file_types: ["*.md", "*.pdf", "*.csv", "*campaign*", "*encounter*", "*ttrpg*"]
---
# Domain Playbook: Tabletop RPG Campaigns & Encounters

*Covers: Session-zero safety contracts (lines, veils, X-card), situation-vs-plot campaign prep, Three-Clue Rule investigation redundancy, action-economy and challenge-rating encounter balancing, faction progress clocks, player-agency vs. railroading safeguards, spotlight rotation, and continuity/retcon ledgers.*

## Map
- Inventory campaign premise, tone boundaries, scheduling cadence, attendance fallback rules (what happens when 1–2 players miss a session), and Session-Zero safety agreements (lines, veils, PvP/loot policy, check-in tools).
- Map core factions, active goals, threat/progress clocks, and location nodes separately from any assumed player sequence ("prep situations, not plots").
- Audit every mystery/investigation node for at least three independent clues pointing to the next revelation so no single missed roll stalls the session.
- Document combat/social/exploration encounters with enemy count, action-economy ratio, terrain hazards, win/loss/retreat conditions beyond "fight to zero HP," and scaling levers for missing or over-leveled characters.

## Simulate
1. **Single-Clue Investigation Stall**:
   - Assume the party fails the single Perception or Investigation check guarding the villain's hideout note. Does play collapse into awkward dead air, or do two alternate clues (rumor, physical trace, faction messenger) plus a fail-forward cost keep momentum moving?
2. **Solo Boss vs. Full Action-Economy Steamroll**:
   - Pit one high-CR monster against 4–5 tactical players with stun/debuff abilities. Simulate Round 1–2: if the boss loses its turn or takes focus fire with zero minions, lair actions, or phase transitions, the climax ends anti-climactically in 10 minutes.
3. **Player Refuses the Obvious Plot Hook**:
   - Assume players ignore the quest giver and chase a minor tavern rumor instead. Check whether active faction clocks still advance off-screen and create reactive hooks without forcing contrived invisible walls.
4. **Absent Player Mid-Cliffhanger**:
   - Drop one player unexpectedly 2 hours before session start while the party is mid-dungeon. Verify the encounter scaling lever and temporary PC handling policy avoid killing the absent character or stalling the group's weekly slot.

## Line-Level & Implementation Checks
- **Session-Zero Safety & Social Contract**: Confirm explicit agreement on content boundaries (`lines`/`veils`), PvP/betrayal rules, house-rule errata, and fast mid-scene safety pause/rewind signals before Session 1.
- **Three-Clue Redundancy & Fail-Forward Design**: Flag any gatekeeper mystery, locked door, or NPC interrogation where a single failed die roll blocks forward progress with zero cost-based fallback.
- **Encounter Objectives & Action Economy**: Verify major fights feature secondary objectives (protect, interrupt, escape, retrieve), dynamic terrain, meaningful enemy morale/retreat thresholds, and balanced turns-per-side.
- **Living World Clocks & Continuity Ledger**: Track NPC names, promises, elapsed in-world days, spent consumables, and active faction countdowns in a single updated session ledger to prevent retcon drift.

## Verification Commands
```bash
# Scan campaign/encounter notes for single-gatekeeper checks, railroading phrasing, or missing safety/scaling notes
rg -ni "(if they fail.*nothing|must kill|only way|forced to|TBD|TODO|no retreat|no clue)" *campaign* *encounter* *ttrpg* *.md 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Single-clue bottleneck** | One Perception roll or secret door holds the entire plot | Failed check halts the session and forces awkward GM hints or fudging |
| **Prep-as-script railroading** | Notes assume "Party agrees, travels East, defeats ambush" | First unexpected player choice breaks all prep and strips player agency |
| **Solo boss action-economy collapse** | One monster with no minions, terrain, or legendary turns | Party stun-locks and melts the centerpiece boss in two anticlimactic rounds |
| **Deathmatch-only encounter design** | Every fight ends only when one side hits zero HP | Combat drags past tension peak into slow attrition cleanup |
| **Unbounded lore-dump intros** | Three-page history monologue before players take an action | Table attention drops immediately; players remember almost zero proper nouns |
| **Missing Session-Zero expectations** | Unspoken PvP, tone, or attendance rules | Real-world table conflict derails campaigns far faster than rules disputes |

## Edge Cases
- **Split-Party Pacing Collapse**: When one character scouts alone for 45 minutes while four players wait silently, engagement tanks; cut back and forth every 5–10 real-world minutes at tension peaks just like cinema crosscutting.
- **Save-or-Suck Instant Removal**: Stun, banishment, or petrification effects that completely remove a player's turns for 30+ minutes of real-time combat induce boredom; add escalating end-of-turn recovery options or partial actions.
- **Spotlight Monopoly by High-Charisma Builds**: When one player handles every social check because of maxed stats, quieter players disengage; seed encounters requiring overlapping skills, faction ties, and character-specific stakes.
- **Power-Creep Economy Inflation**: Handing out unlimited gold or stacking magic items early breaks baseline challenge math and removes reward excitement; tie upgrades to narrative milestones, downtime sinks, and consumable charges.

## Personas
- **Game Master (GM)**: Needs lean, improvable node prep, resilient clue redundancy, fast monster scaling levers, and a crisp post-session continuity ledger.
- **Players**: Need meaningful agency with visible consequences, balanced spotlight time, clear safety boundaries, and memorable dynamic encounters.
- **Adventure / Module Author**: Needs table-ready formatting (bulleted sensory cues, bold skimmable triggers, clear fail-forward boxes) playable cold at the table.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When an investigation or heist scenario places a plot-critical revelation behind a single locked door or skill roll, one unlucky die result stalls the entire session; apply the Three-Clue Rule with at least three independent clues plus a fail-forward cost (time loss, alarm, or complication).
- When a centerpiece boss encounter pits one solo enemy against a full tactical party without minions, terrain hazards, or bonus actions, focus fire and control effects erase the threat in two rounds; balance action economy with dynamic adds, environmental shifts, and multi-stage triggers.
- When campaign prep scripts a linear sequence of assumed player choices ("then the party surrenders and gets captured"), the first creative workaround invalidates the session notes and tempts railroading; prep active faction goals, locations, and countdown clocks instead of fixed outcomes.
- When a group launches a long campaign without an explicit Session-Zero contract covering tone, PvP, content lines/veils, and absent-player handling, mid-campaign boundary friction halts play unexpectedly; document and confirm those ground rules before character creation locks.
- When travel, dungeon, or mystery sessions grant infinite penalty-free retries on checks with zero advancing world clock, players spam attempts until they roll high and all tension evaporates; attach every slow retry or rest to a visible countdown clock, resource drain, or escalating patrol table.
