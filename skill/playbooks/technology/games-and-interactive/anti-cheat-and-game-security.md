---
id: technology/games-and-interactive/anti-cheat-and-game-security
pillar: technology
subdomain: games-and-interactive
tags: [anti-cheat, security, server-authority, telemetry, griefing]
file_types: ["*.cs", "*.cpp", "*.h", "*.rs", "*.go", "*.lua"]
---
# Domain Playbook: Anti-Cheat and Game Security

*Covers: Server-authoritative validation, movement/cooldown sanity, information hiding (fog of war), replay audits, and anti-griefing controls.*

## Map
- **Trust Boundary Inventory**: Classify every client-sent message (`intent` vs `result`); flag anywhere client reports damage, currency, position, or RNG outcome directly.
- **Information & Fog-of-War Culling**: Verify server never replicates hidden enemy coordinates, hand cards, or loot contents until legitimately visible.
- **Physics & Action Plausibility**: Map server-side speed caps, cooldowns, ammo/resource accounting, line-of-sight raycasts, and inventory transaction locks.
- **Telemetry, Replays & Ban Pipeline**: Audit deterministic replay logs, statistical anomaly detectors, appeal flow, and delayed ban waves.
- **Griefing & Abuse Controls**: Check friendly fire, chat/voice mute, vote-kick abuse, and account-ban evasion friction.

## Simulate
- **Modified-Client Packet Tamper**: Replay forged client packets claiming `move_speed * 5`, `cooldown = 0`, `damage = 9999`, or `grant_item(id)`; server must reject 100% and log tamper score.
- **Packet-Sniffing Wallhack Audit**: Inspect raw server replication packets while an enemy stands behind opaque wall/smoke/fog; enemy coordinates must be absent (0 bytes leaked) until visibility ray passes.
- **Race-Condition Dupe Test**: Fire 20 concurrent `trade_confirm` / `mail_claim` / `drop_item` requests within 10ms; database/actor lock must ensure item exists in exactly 1 slot post-transaction.
- **False-Positive Lag Check**: Simulate legitimate player experiencing 300ms lag spike or rocket-jump physics boost; anti-speedhack check must clamp/rubber-band cleanly without false permanent ban.
- **Replay Statistical Threshold**: Verify automated detection flags inhuman stats (e.g., > 5 SD headshot/reaction outliers over >= 30 matches) for review rather than banning on 1 lucky clip.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Client-authoritative hits/currency | Client sends `apply_damage(999)` or `add_gold(500)` | Trivial memory edit grants godmode and destroys game/economy |
| Replicating occluded enemies | Server sends all player positions; client hides behind walls | Simple packet sniffer or ESP overlay yields permanent wallhack |
| Non-atomic trade/bank writes | Read balance -> sleep/network -> write balance | Concurrent clicks or disconnect-timing dupes rare items endlessly |
| Instant auto-ban on single spike | Packet burst triggers naive speed check -> permaban | Legitimate high-ping or physics-launched players banned unfairly |
| Client-side RNG seed/drops | Client rolls loot box or critical hit locally | Attacker freezes RNG state or retries until guaranteed rare drop |
| Unthrottled vote-kick / report | 3-stack queues with solo and kicks/mass-reports at end | Innocent solo players lose match rewards and get automated chat bans |

## Edge Cases
- **Client-side mod / accessibility tool collision**: Screen readers, overlays, or Linux Proton translation layers trip naive kernel/memory anti-cheat hooks.
- **Desync-induced ghost exploits**: Exploiter artificially throttles outbound ACK (`lag switch`) to freeze on server while moving locally, then bursts hits.
- **Economy-wide dupe rollback dilemma**: Duped items hit player auction house before detection; requires item-UUID provenance tracking to claw back safely.
- **Replay / spectator API leak**: Live spectator stream without >= 2-3 minute delay lets a friend stream enemy positions in real time.

## Personas
- **Packet-Forging Cheater**: Treats client binary as untrusted and sends raw mutated protobuf/JSON payloads straight to server socket.
- **Packet-Sniffer ESP User**: Never modifies memory; passively reads unencrypted/occluded server state updates on a second PC.
- **Concurrency Item Duper**: Spams bank withdraw + instance crash + trade accept across two sessions simultaneously.
- **High-Ping Innocent Player**: Suffers 400ms jitter and physics knockback to expose false-positive anti-cheat bans.

## Line-Level & Implementation Checks
- **Server-side authority on RPC/packet handlers**: Verify incoming client RPCs validate `playerId == senderSession.playerId`, clamp speed/position deltas (`distance <= maxSpeed * dt + tolerance`), and recompute damage/loot server-side.
- **Fog-of-war replication culling**: Check entity-sync serializers filter out occluded/hidden enemies *before* writing to the client socket buffer, never relying on client-side visibility flags.
- **Atomic inventory & currency transactions**: Confirm trade/mail/bank mutations wrap balance checks and item transfers in a single DB transaction (`SELECT ... FOR UPDATE`) or actor lock.
- **Server-owned RNG**: Verify loot rolls, crit chances, and shuffle seeds use server CSPRNG (`crypto/rand`, `secrets`) rather than client-supplied seeds.

## Verification Commands
- `go test ./...` / `cargo test` / `dotnet test` — runs RPC validation, inventory race-condition, and replication-culling tests.
- `npm test` — runs TypeScript game-server packet fuzzing and rate-limit tests.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Client-Authoritative Hit Validation Allows Impossible Reach**: Trusting client-reported damage events or target positions without server-side raycast and distance verification lets tampered clients hit targets across walls or beyond weapon range. Reconcile combat hits on the server using bounded lag-compensated position history and reject out-of-envelope claims.
- **Client-Authoritative Cooldown and Inventory Validation**: Enforcing ability cooldowns or consumable deductions solely on the game client allows modified clients to bypass limits via packet replay or memory edits. Validate cooldown timestamps and inventory mutations authoritatively on the server.
- **Anti-Cheat Memory Scanner Signature False Positive**: Scanning game client process memory for plain string signatures without memory protection page checks flags legitimate background tools as cheats. Restrict memory scanner to executable memory regions and verify digital signatures.
- Flagging unsigned GPU monitoring utilities, accessibility screen readers, or chat overlays heuristically triggers false-positive kicks and support backlogs among legitimate players. Maintain a tested compatibility allowlist for common benign overlays and stage heuristic rules in shadow-log mode first.

