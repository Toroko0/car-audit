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
- *No promoted rules yet.*
- **Unthrottled Game Netcode Sending Full World State Per Tick**: Broadcasting every entity's complete transform and state on every server simulation tick exhausts client downstream bandwidth in crowded scenes and triggers packet fragmentation. Use delta compression against the last acknowledged snapshot combined with spatial interest culling per client.
- **Unbounded Snapshot Jitter Buffer Inflates Input Delay**: Allowing a client snapshot interpolation jitter buffer to grow without a hard ceiling after transient packet bursts leaves players stuck with permanent multi-hundred-millisecond visual delay even after the network recovers. Cap buffer depth and gradually shrink excess ticks back toward target latency.
- **LAN Lobby Discovery Failing Without Direct IP Join**: Relying exclusively on UDP broadcast packets for LAN game discovery fails across segmented Wi-Fi guest networks, VLANs, and virtual LAN tunnels. Always include a manual direct IP-and-port join option alongside automatic broadcast discovery.
- **Multiplayer Netcode Unordered UDP Sequence Desync**: Processing out-of-order UDP state snapshot packets without sequence number validation causes player character position teleporting. Ignore late UDP packets whose sequence numbers precede last applied server tick.
- **Netcode Client Side Prediction Reconciliation Rubberbanding**: When implementing multiplayer client-side prediction, failing to cap maximum unacknowledged input history buffer size causes exponential state reconciliation catch-up spikes during packet burst loss; clamp input prediction buffers to prevent visual rubberbanding.
- **Multiplayer Netcode Trusting Client Hit Detection**: When multiplayer combat trusts client-reported hit confirmations without server-side lag-compensated validation, trivial memory edits enable instant-kill cheats; validate line-of-sight and cooldowns on the authoritative server.
- Comparing packet sequence numbers with naive greater-than operators causes older delayed packets to be treated as brand new once 16-bit sequence counters wrap around past 65535. Use modular wrap-safe comparison helpers across all snapshot acknowledgments and input buffers.

