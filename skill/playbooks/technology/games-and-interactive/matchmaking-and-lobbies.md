---
id: technology/games-and-interactive/matchmaking-and-lobbies
pillar: technology
subdomain: games-and-interactive
tags: [matchmaking, lobbies, mmr, queues, backfill]
---
# Domain Playbook: Matchmaking and Lobbies

*Covers: MMR/Glicko/TrueSkill rating, queue time vs skill spread, premade party balancing, backfill, AFK ready-checks, and low-pop fallback.*

## Map
- **Rating & Uncertainty Model**: Inspect MMR update rule, placement uncertainty (`sigma`), decay, and separation between ranked skill vs casual MMR.
- **Queue Pool & Expansion Rules**: Map regions, playlists, input-device pools, and time-based relaxation curves (ping vs MMR spread).
- **Party & Role Constraints**: Trace how solo players vs 5-stacks and role queues (tank/support/DPS) are matched without extreme wait times.
- **Lobby Lifecycle & Ready Gate**: Audit ready-check timers, map voting, dodge penalties, backfill eligibility, and match cancellation on early leaver.
- **Low-Population & Off-Peak Handling**: Verify bot fill rules, cross-region fallback warnings, and server spin-up warm pool budgets.

## Simulate
- **Queue Time & Population Math**: For `M` players/match and `P` playlists, compute minimum concurrent active users needed for < 60s queue (`CCU >= P * M * avg_match_sec / target_queue_sec`); flag playlist fragmentation (`P > 8` on small playerbase).
- **Smurf & Placement Calibration Speed**: Simulate a top-1% player starting on a fresh account; verify uncertainty boost moves MMR to true bracket within `<= 10-15` games rather than ruining 60 low-rank lobbies.
- **5-Stack vs Solo Fairness Audit**: Test premade 5-stack win rate against 5 random solos of equal raw MMR; apply party-coordination MMR offset (`+100 to +250` Elo equivalent) if win rate > 58%.
- **AFK & Ready-Check Cascade**: Drop 1 of 10 players during ready-check or loading screen; confirm remaining 9 return to front of priority queue (`< 10s` re-pop) and leaver gets escalating cooldown.
- **Backfill Mercy Rule**: Test joining a match down 0-4 with 30s left; backfill protection must waive loss penalty and grant priority requeue.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Too many split playlists | 12 modes x 6 regions = 72 tiny queues | Off-peak queues exceed 15 minutes; players quit game |
| Raw avg MMR on wide parties | Diamond + Bronze duo faces two Golds | Diamond hard-carries lobby with 75%+ win rate |
| Punishing backfill victims | Solo player backfilled into 10-second lost match | Player eats MMR loss and cooldown if they leave dead lobby |
| No early-leaver abort | Teammate disconnects at 0:15; match plays out 4v5 | 25 minutes of wasted miserable stomp for remaining 4 players |
| Uncapped ping relaxation | Queue expands worldwide after 90s silently | Players dropped onto 280ms overseas servers without consent |
| Static bot replacement in ranked | AFK human replaced by predictable feeding AI | Enemy team farms bot for ultimate charge/economy advantage |

## Edge Cases
- **Win-trading at top 0.1%**: High-MMR players queue simultaneously at 4am on low-pop server to farm matched accounts.
- **Role-queue bottleneck starvation**: 70% DPS, 15% Tank, 15% Support creates 20-minute DPS queues unless flex incentives or flexible slots exist.
- **Cross-play input mismatch**: Controller aim-assist vs mouse+keyboard flicks in same ranked pool without input-based or balanced matchmaking.
- **Lobby stuck on failed server allocation**: Matchmaker reserves 10 players, game server crashes on boot, and all 10 hang indefinitely on "Connecting...".

## Personas
- **Off-Peak Solo Queuer**: Queues at 3am in Oceania to expose dead playlist fragmentation and 300ms cross-region traps.
- **High-Skill Smurf**: Tests how fast placement MMR adaptation isolates outlier win streaks from newbie lobbies.
- **Premade 5-Stack**: Queues coordinated voice squad against solo players to test coordination offset math.
- **Serial Dodger / AFK Troll**: Declines 5 ready-checks in a row or goes AFK at minute 1 to test priority requeue and early-abort rules.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
