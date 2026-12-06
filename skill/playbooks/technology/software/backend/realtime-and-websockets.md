---
id: technology/software/backend/realtime-and-websockets
pillar: technology
subdomain: software
tags: [websockets, sse, pubsub, presence, backpressure]
---
# Domain Playbook: Realtime & WebSockets

*Covers: WebSockets, Server-Sent Events (SSE), pub/sub fanout, presence state, heartbeats, reconnect storms, and slow-consumer backpressure.*

## Map
- **Connection lifecycle**: HTTP upgrade + auth handshake -> room/channel subscription -> heartbeat ping/pong -> delta stream -> clean close or reconnect + catch-up.
- **State split**: Ephemeral socket registry (in-memory per node) vs shared pub/sub bus (Redis/NATS) vs durable event log/snapshot store.
- **Fanout topology**: 1-to-1, small room (`< 100`), or broadcast channel (`10,000+` subscribers).
- **Ordering & gap recovery**: Monotonic sequence IDs per stream (`seq`) + client `last_seen_seq` replay window.
- **Resource limits**: Max concurrent connections per node/IP, max outbound send-buffer bytes, max message size, and idle timeout.

## Simulate
- **Reconnect storm math**: If `50,000` clients disconnect simultaneously during a deploy and reconnect immediately, `50,000` TLS/auth handshakes hit in `1s`; verify client exponential backoff + full jitter (e.g., `1s..30s`) spreads load to `<= 2,500/s`.
- **Slow-consumer memory bound**: Simulate a client reading at `1 KB/s` on a `100 KB/s` stream; verify server caps per-socket outbound buffer (e.g., `<= 256 KB` or `100` frames) and drops/disconnects slow sockets rather than OOMing the node.
- **Gap recovery trace**: Disconnect client for `15s` while 40 messages arrive; on reconnect with `since_seq`, verify client receives missed events `N+1..N+40` (or clean `resync_required` snapshot) with zero silent holes.
- **Zombie connection detection**: Drop client network silently (half-open TCP without FIN); verify server ping interval (`15-30s`) + pong timeout (`10s`) reaps dead sockets within `40s`.
- **Auth & permission revocation**: Revoke a user's room access mid-session; verify active socket subscription is terminated or rejected on next message rather than staying open until disconnect.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Unbounded per-socket send buffer | Mobile client enters tunnel / stalls | Server buffers MBs per socket until node OOM crashes |
| Zero jitter on client reconnect | Server restart / load-balancer drain | Thundering herd DDoSes auth DB and prevents recovery |
| Missing heartbeat / ping-pong | NAT/firewall silently drops idle TCP | Half-open zombie connections exhaust file descriptors |
| Auth checked only on HTTP upgrade | User removed from workspace while connected | Unauthorized user continues receiving live stream |
| Single-node in-memory pub/sub | App scales from 1 to 2+ backend pods | Users on Pod A never see messages sent by Pod B |
| Broadcast without sequence IDs | Brief network blip + reconnect | Silent missed updates; client state diverges permanently |
| Accepting `Origin: *` on WS upgrade | Malicious site opens WS with user cookies | Cross-Site WebSocket Hijacking (CSWSH) leaks live data |

## Edge Cases
- **Load balancer idle timeouts**: AWS ALB/Nginx default `60s` idle timeout kills quiet SSE/WS streams; keep heartbeat `< 30s`.
- **Presence flapping on mobile**: Brief backgrounding triggers rapid disconnect/reconnect; debounce offline presence transitions by `5-15s`.
- **Large initial snapshot + live delta race**: Client fetches HTTP snapshot while events arrive; client must subscribe (buffering events) *before* fetching snapshot with version `V`, then apply buffered events `> V`.
- **Fanout amplification (N-squared)**: A room of `1,000` users where every cursor move broadcasts to `999` peers creates `1M msg/s` at `1k` moves/s; batch/coalesce frames (`50-100ms` tick).
- **Binary vs text frame limits**: Enforce `max_payload_bytes` (e.g., `64 KB`) at WS server config to block single-frame memory bombs.

## Personas
- **Subway Tunnel Commuter**: Loses signal for 45 seconds mid-stream, leaving TCP half-open, then reconnects expecting zero missed messages.
- **Stalled 2G Subscriber**: Completes WS handshake, subscribes to a busy feed, and stops reading TCP buffers to starve server RAM.
- **50k Deploy Herd**: Every browser tab wakes simultaneously when a pod rolls and slams `/ws` + `/auth/refresh` at `t=0`.
- **Cross-Origin Hijacker**: Embeds `new WebSocket(...)` on an external page to piggyback browser session cookies.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
