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
- **Client-Authoritative Hit Validation Allows Impossible Reach**: Trusting client-reported damage events or target positions without server-side raycast and distance verification lets tampered clients hit targets across walls or beyond weapon range. Reconcile combat hits on the server using bounded lag-compensated position history and reject out-of-envelope claims.
- **Client-Authoritative Cooldown and Inventory Validation**: Enforcing ability cooldowns or consumable deductions solely on the game client allows modified clients to bypass limits via packet replay or memory edits. Validate cooldown timestamps and inventory mutations authoritatively on the server.
- **Anti-Cheat Memory Scanner Signature False Positive**: Scanning game client process memory for plain string signatures without memory protection page checks flags legitimate background tools as cheats. Restrict memory scanner to executable memory regions and verify digital signatures.
- Flagging unsigned GPU monitoring utilities, accessibility screen readers, or chat overlays heuristically triggers false-positive kicks and support backlogs among legitimate players. Maintain a tested compatibility allowlist for common benign overlays and stage heuristic rules in shadow-log mode first.
- Applying aggressive zero-lookahead brickwall limiters on the master game audio bus to prevent clipping introduces severe inter-modulation distortion during loud combat scenes. Fix: Use multi-band peak limiters with 5ms lookahead windows and implement gain staging across individual sub-mix buses.
- Failing to clear active audio DSP reverb tails when a player transitions between different environmental audio zones leaks indoor reverberation into outdoor scenes. Fix: Trigger a smooth linear decay flush (ClearReverbBuffers) on active audio bus filters during environment zone transitions.
- Designing platforming levels with downward leaps where the landing surface lies outside the player's active camera viewport forces unfair trial-and-error deaths. Fix: Adjust camera framing parameters or use visual breadcrumbs (like falling leaves or coin trails) to guide off-screen landings.
- Extrapolating remote player movement (dead reckoning) without applying a smoothing or interpolation curve causes violent position snapping when authoritative server packets arrive. Fix: Use linear or cubic spline interpolation between the extrapolated position and the new authoritative server position over a short timeframe (e.g., 100ms).
- Forcing players to backtrack through long, previously cleared level corridors without new encounters or fast-travel shortcuts kills game pacing and induces boredom. Fix: Unlock one-way shortcuts (e.g., lowered ladders or opened gates) or dynamically spawn fresh enemy encounters upon key pickup.
- Placing game objects millions of units away from the world origin (0,0,0) causes severe vertex jitter and animation tearing due to 32-bit floating-point precision loss. Fix: Implement a 'floating origin' system that recenters the world coordinate space around the player when they travel too far.
- Applying 3D Head-Related Transfer Function (HRTF) binaural filtering without spectral pinna notch cues creates elevation ambiguity, confusing sounds above versus below the player. Fix: Incorporate pinna spectral notch filtering and early reflection delays into 3D HRTF spatialization profiles.
- Using an unseeded or un-synchronized Random Number Generator (RNG) for gameplay events in a deterministic lockstep multiplayer game guarantees immediate client divergence. Fix: Initialize a synchronized pseudorandom number generator (PRNG) with a shared seed on all clients before starting the match, and isolate UI/visual RNG from gameplay logic.
- Instantiating multiple active AudioListener components in a single game scene causes the audio engine to mute all spatial sounds and throw console spam. Fix: Ensure only one AudioListener is active globally (usually attached to the active main camera) and disable listeners on spawned prefabs.
- Simulating high-velocity projectiles using standard discrete collision detection causes them to pass through thin geometry entirely between two physics frames. Fix: Enable Continuous Collision Detection (CCD) or use raycasting from the previous frame's position for fast-moving objects.
- Overcrowding a level environment with competing high-contrast visual points of interest causes player disorientation and hides key objective paths. Fix: Use key lighting contrast and subtle architectural framing (leading lines) to direct player sightlines exclusively toward primary objectives.
- Sending a game state payload larger than the network Maximum Transmission Unit (MTU, typically ~1500 bytes) over raw UDP causes silent drops, as UDP lacks built-in reassembly guarantees across diverse routers. Fix: Implement an application-layer packet fragmentation and reassembly system, or keep UDP payload sizes strictly under 1200 bytes.
- Gating combat ability cooldowns or fire-rate limits exclusively on client-side timers lets tampered clients accelerate local clocks and spam actions faster than allowed. Validate elapsed server timestamps for every gated action before applying state changes.
- Issuing instant permanent bans solely from heuristic memory signatures triggers false-positive waves whenever legitimate GPU overlays or accessibility tools update; route novel heuristics to shadow-log review before automating bans.
- Explicitly test anti-cheat runtime updates against supported compatibility layers and handheld OS environments inside staging before shipping live patches. Unannounced kernel-driver changes lock out legitimate paying players overnight.
- Accepting self-attested anti-tamper booleans from an untrusted client allows modified binaries to spoof healthy checks effortlessly. Pair client signals with authoritative server-side behavioral and physics validation.
- Issuing permanent automated hardware bans immediately upon heuristic anomalies without preserving signed telemetry logs or offering a review channel permanently penalizes innocent players affected by overlay tools or driver updates. Store tamper-evident evidence and run staged review queues.
- Issue detection-based anti-cheat bans in delayed randomized waves rather than immediately upon first signature trigger. Instant bans let cheat authors binary-search which exact feature triggered detection and iterate rapidly.
- Route contested automated anti-cheat suspensions to a lightweight human telemetry review queue before issuing permanent account lockouts. Overlays, accessibility tools, and unusual drivers trigger occasional false positives that damage player reputation.
- Letting the game client assert authoritative positions or ability cooldowns without server-side velocity and state checks enables trivial packet tampering. Validate every gameplay mutation on the authoritative server.
- Accepting raw client world-position coordinates without checking elapsed time and maximum movement velocity lets modified clients teleport across maps; validate movement deltas server-side against character speed bounds and terrain collisions.
- Accepting damage amounts, cooldown timestamps, or inventory grants computed exclusively on the player client lets tampered packets insta-kill opponents or duplicate items. Keep combat resolution, cooldown enforcement, and inventory mutations strictly server-authoritative with sanity bounds.
- Applying every incoming client movement packet without validating elapsed server time and maximum legal velocity lets tampered clients teleport across maps instantly. Clamp movement deltas against server delta time, flag impossible speeds, and reconcile violating positions authoritatively.
- Calling global unseeded random helpers inside physics or combat ticks causes client replays and server audit simulations to diverge immediately. Isolate deterministic seeded RNG streams per match instance.

- Perform hit validation on the server using a bounded history buffer of hitbox snapshots indexed by the shooter's render timestamp rather than trusting client hit claims; cap maximum rewind duration so spoofed stale timestamps cannot register hits against long-moved targets.
