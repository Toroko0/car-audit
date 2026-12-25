---
id: technology/games-and-interactive/multiplayer-netcode-and-lan
pillar: technology
subdomain: games-and-interactive
tags: [multiplayer, netcode, rollback, determinism, lan]
file_types: ["*.cs", "*.cpp", "*.h", "*.rs", "*.go"]
---
# Domain Playbook: Multiplayer Netcode and LAN

*Covers: Tick-rate simulation, client-side prediction, rollback/lag compensation, state snapshots, disconnect/reconnect, and LAN discovery.*

## Map
- **Authority & Topology**: Classify dedicated server, listen/host-migration, peer-to-peer rollback, or lockstep RTS; verify server-authoritative state ownership.
- **Tick & Snapshot Cadence**: Map fixed simulation tick rate (20Hz/60Hz/128Hz), interpolation delay buffer, and delta compression.
- **Prediction & Reconciliation**: Trace local input prediction, server ack sequence numbers, misprediction rewind, and error smoothing.
- **Disconnect, Rejoin & Host Migration**: Trace packet loss timeouts, mid-match rejoin snapshot sync, AFK replacement, and clean match teardown.
- **LAN & Offline Discovery**: Check mDNS/UDP broadcast discovery, NAT traversal/relay fallback, and firewall port prompts.

## Simulate
- **Bandwidth & Tick Budget**: Compute `bytes_per_sec = players * updates_per_tick * tick_hz`; verify client downstream fits <= 50-100 KB/s at peak 64-player combat without exceeding MTU (1,200B UDP).
- **Artificial Lag & Jitter Injection**: Inject `150ms` RTT + `40ms` jitter + `3%` packet loss + `1%` reorder; verify hit-reg fairness, zero rubber-banding loops, and clean interpolation.
- **Rollback Frame Budget**: For fighting/action rollback at 60fps (`16.67ms` frame), verify `save + 7_frames_resim <= 8ms` CPU so rendering does not drop below 60Hz.
- **Mid-Match Rejoin & State Sync**: Disconnect a client for 30s during intense physics/inventory changes, then reconnect; verify full snapshot resync without leaking hidden fog-of-war or duplicating spawned entities.
- **Lockstep Determinism Check**: Replay identical input log across Windows x64, Linux, and macOS ARM64; assert identical frame checksums (watch `sin`/`cos` and float order!).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Unbounded lag compensation | Server rewinds world 600ms for high-ping shooter | Low-ping player gets shot cleanly behind solid wall 0.5s later |
| Frame-rate-coupled physics | Movement/cooldowns tied to `render_dt` instead of fixed tick | 144Hz players jump higher or run faster than 60Hz players |
| Non-deterministic float in lockstep | Using `Math.sin` or unsorted hash iteration in simulation | Silent desync splits match into two divergent realities by minute 3 |
| Naive host migration pause | Listen host rage-quits at match climax | All 11 players dropped to menu with zero XP/stats saved |
| Missing sequence wraparound | 16-bit packet sequence ID wraps past `65535` | Every packet after ~18 min treated as stale and silently dropped |
| Broadcast-only LAN discovery | Relies solely on UDP `255.255.255.255` across subnets/VPNs | Players on local Wi-Fi/Tailscale cannot see LAN lobby without direct IP entry |

## Edge Cases
- **Bufferbloat spike during upload**: Player's OS cloud backup saturates upload, turning 30ms ping into 800ms one-way queue delay.
- **Downed/disconnected teammate soft-lock**: Co-op puzzle or extraction gate requires all 4 players present; 1 disconnect locks remaining 3 players permanently.
- **Rejoin ghost / duplicate entity**: Reconnecting player spawns a second avatar while timed-out avatar still holds unique quest item.
- **LAN without internet auth**: Steam/EOS/account token fails on air-gapped tournament LAN unless explicit offline LAN toggle exists.

## Personas
- **200ms Wi-Fi Warrior**: Plays fast-paced matches on lossy coffee-shop Wi-Fi to expose unfair lag-comp and rubber-banding.
- **Rage-Quitting Host**: Pulls Ethernet cable 10 seconds before losing to break listen-server migration and stat persistence.
- **Cross-Platform Desync Tester**: Joins lockstep match from ARM64 Mac vs x64 Windows to break float/math determinism.
- **Air-Gapped LAN Organizer**: Runs 16-player local tournament with zero WAN access and strict firewall rules.

## Line-Level & Implementation Checks
- **Fixed-timestep simulation isolation**: Verify physics/gameplay loops step with constant `FIXED_DT` inside an accumulator rather than variable `frame_dt`, and never mutate simulation state inside render callbacks.
- **Sequence wraparound arithmetic**: Check 16-bit/32-bit packet sequence comparisons use modular wraparound math (`((s1 - s2) & 0xFFFF) < 0x8000`) rather than naive `s1 > s2`.
- **Lag-compensation rewind cap**: Verify hit-validation rewind clamps `rewind_ms <= MAX_LAG_COMP_MS` (e.g. `200ms`) so high-ping clients cannot shoot players long after taking cover.
- **Lockstep determinism hygiene**: In deterministic/rollback simulations, check for unsorted map iteration, platform-dependent `sin`/`cos`, or uninitialized frame-state fields.

## Verification Commands
- `cargo test` / `ctest --output-on-failure` / `go test ./...` — runs fixed-tick determinism, sequence-wraparound, and snapshot-resync tests.
- `dotnet test` / `npx tsc --noEmit` — verifies netcode serialization and rollback frame-budget tests.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Unthrottled Game Netcode Sending Full World State Per Tick**: Broadcasting every entity's complete transform and state on every server simulation tick exhausts client downstream bandwidth in crowded scenes and triggers packet fragmentation. Use delta compression against the last acknowledged snapshot combined with spatial interest culling per client.
- **Unbounded Snapshot Jitter Buffer Inflates Input Delay**: Allowing a client snapshot interpolation jitter buffer to grow without a hard ceiling after transient packet bursts leaves players stuck with permanent multi-hundred-millisecond visual delay even after the network recovers. Cap buffer depth and gradually shrink excess ticks back toward target latency.
- **LAN Lobby Discovery Failing Without Direct IP Join**: Relying exclusively on UDP broadcast packets for LAN game discovery fails across segmented Wi-Fi guest networks, VLANs, and virtual LAN tunnels. Always include a manual direct IP-and-port join option alongside automatic broadcast discovery.
- **Multiplayer Netcode Unordered UDP Sequence Desync**: Processing out-of-order UDP state snapshot packets without sequence number validation causes player character position teleporting. Ignore late UDP packets whose sequence numbers precede last applied server tick.
- **Netcode Client Side Prediction Reconciliation Rubberbanding**: When implementing multiplayer client-side prediction, failing to cap maximum unacknowledged input history buffer size causes exponential state reconciliation catch-up spikes during packet burst loss; clamp input prediction buffers to prevent visual rubberbanding.
- **Multiplayer Netcode Trusting Client Hit Detection**: When multiplayer combat trusts client-reported hit confirmations without server-side lag-compensated validation, trivial memory edits enable instant-kill cheats; validate line-of-sight and cooldowns on the authoritative server.
- Comparing packet sequence numbers with naive greater-than operators causes older delayed packets to be treated as brand new once 16-bit sequence counters wrap around past 65535. Use modular wrap-safe comparison helpers across all snapshot acknowledgments and input buffers.
- Broadcasting full world-entity state arrays every tick instead of delta-compressed snapshots saturates upload bandwidth in large matches and spikes packet loss; transmit only changed entity fields relative to the last acknowledged client tick.
- Updating jump arcs, movement speed, or cooldowns directly inside the variable render frame loop speeds up or slows down gameplay across 60 Hz, 144 Hz, and 240 Hz screens. Decouple simulation logic into a fixed-timestep accumulator loop and interpolate rendered visuals separately.
- Stepping physics and collision resolution directly with raw variable frame delta-time lets slow frames tunnel fast projectiles through thin walls and desync multiplayer clients. Use a fixed-timestep accumulator for simulation updates while interpolating rendered transforms separately.
- Provide a direct local-IP host-and-join mode that skips mandatory cloud matchmaking heartbeats during local LAN events. Cloud auth dependencies kill tournament matches whenever venue internet drops.
- Discovering local lobbies exclusively via UDP broadcast breaks on isolated guest Wi-Fi and bridged VLANs where broadcast packets are dropped. Always expose a manual host IP and port connect box alongside auto-scan.
- Immediately overwriting the client position with an authoritative server snapshot on small prediction mismatches creates jarring rubberbanding under jitter. Smooth minor divergence with exponential interpolation and reserve hard snaps for large threshold breaches.
- Sizing the client entity interpolation buffer smaller than jitter spikes starves smooth playback and triggers constant extrapolation snapping. Adapt interpolation delay to at least two snapshot intervals plus jitter margin.
- Falling back across continents silently during quiet hours drops players into 200ms matches without warning or opt-out. Display estimated region ping before locking cross-region lobby placement.
- Applying instant match bans when a client socket drops briefly turns transient router hiccups into permanent loss penalties. Hold disconnected slots for a short grace window allowing seamless rejoin.
- Growing the client entity-interpolation buffer dynamically during packet loss without a hard ceiling or catch-up decay leaves remote actors permanently delayed seconds behind live state. Clamp interpolation delay and gradually converge back to the target snapshot window.
- Passing unclamped frame delta times after alt-tab freezes straight into collision integrators teleports entities straight through thin walls. Use fixed simulation timesteps with clamped frame accumulators.
- In server-authoritative multiplayer shooters, clamp lag-compensation rewind windows to a strict latency ceiling (such as 150 to 200 ms). Unbounded rewind lets high-latency clients register hits on targets that already moved safely behind solid cover on the server timeline.
- Validating projectile hits solely against current server positions ignores client interpolation delay and causes visually accurate shots on moving targets to miss; implement bounded server-side lag compensation with a strict maximum rewind cap.
- Stamp deterministic lockstep replay files with exact simulation version hashes and warn users gracefully when opening replays across incompatible builds. Unversioned replays diverge unpredictably after minor tuning patches.
- Validate movement deltas, teleport limits, and stamina budgets authoritatively on the game server rather than accepting client-reported coordinates verbatim. Unchecked client positions enable instant speed-hacks and out-of-bounds clipping.
- Letting rollback buffers rewind dozens of frames without a hard cap spikes frame time and ruins match playability during packet bursts. Cap max rollback frames and degrade cleanly to input delay or disconnect notice.

- When using fixed-timestep physics interpolation to eliminate high-refresh jitter, keep movement updates inside the physics tick and call `reset_physics_interpolation()` immediately after teleports, respawns, or snap corrections so entities do not streak across the screen between old and new transforms.
- Sending match-end, spawn, or state-transition signals on the default unreliable transport channel silently drops packets under burst loss, leaving clients desynchronized until timeout. Route discrete state transitions over a reliable ordered channel with explicit sequence acknowledgments.
- When entity counts climb in late-match chaos and full UDP world snapshots exceed typical network path MTU limits, silent IP fragmentation multiplies packet-loss probability and freezes client interpolation. Delta-compress snapshots and split updates below conservative byte ceilings with per-chunk reassembly tracking.
