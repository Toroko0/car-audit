---
id: technology/software/backend/realtime-and-websockets
pillar: technology
subdomain: software
tags: [websockets, sse, pubsub, presence, backpressure]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.rs", "*.java", "*.kt"]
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

## Line-Level & Implementation Checks
- **Per-socket send-buffer & frame caps**: Verify WebSocket server config sets `maxPayload` (e.g., `<= 64 KB`) and checks `ws.bufferedAmount > MAX_BUFFER` to drop slow consumers before node OOM.
- **Upgrade `Origin` & per-message auth**: Check HTTP upgrade validates exact `Origin` allowlist (blocking CSWSH) and re-checks room/tenant ACLs on subscription or token expiry.
- **Heartbeat & zombie socket reaping**: Confirm server sends `ping` every `15-30s`, tracks `isAlive` on `pong`, and calls `ws.terminate()` / `conn.Close()` on timeout.
- **Jittered client reconnect & sequence catch-up**: Verify client reconnect handlers use exponential backoff + full jitter and pass `last_seen_seq` to replay missed frames without gaps.

## Verification Commands
- `npm test` / `go test -race ./...` / `pytest -q tests/ws/` — runs slow-consumer drop, heartbeat-reap, and sequence-gap recovery tests.
- `npx tsc --noEmit` — verifies WebSocket message union types and sequence-number contracts.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Realtime PubSub Broadcast Payload Schema Version Mismatch**: Broadcasting raw untyped JSON payloads across real-time WebSocket channels without schema version tags causes client deserialization crashes during rolling server deployments. Wrap broadcast payloads in versioned envelope schemas.
- **Realtime Stream Sequence Gap Discontinuity Silent Hole**: Reconnecting real-time stream consumers without monotonically increasing sequence IDs causes missed messages during brief network drops. Provide a since_seq replay window or force a full state resync.
- **Realtime Presence Service Transient Disconnect Flapping**: Emitting offline presence events immediately upon WebSocket disconnection triggers rapid online and offline presence flapping during brief network reconnects. Debounce presence offline notifications with a 15-second grace period.
- **Redis PubSub Multi-Node Message Duplicate Broadcast**: Subscribing to Redis PubSub channels on multiple WebSocket cluster nodes without tracking connection-local socket IDs broadcasts duplicate messages to multi-tab users. Key pubsub socket delivery on unique connection session tokens.
- **WebSocket Reconnection Backoff Thundering Herd Server Spike**: Implementing client WebSocket reconnection loops using fixed intervals without randomized jitter causes thundering herd reconnection storms on server restarts. Add full randomized jitter to client reconnect delays.
- **Redis PSUBSCRIBE Pattern Matching CPU Hotspot**: Using wildcard pattern subscriptions PSUBSCRIBE with thousands of active rooms forces Redis to evaluate glob pattern regexes against every published message. Prefer explicit channel subscriptions SUBSCRIBE with room ID keys.
- **Server-Sent Events Cross-Origin Access-Control-Max-Age Omission**: Serving Server-Sent Events from cross-origin domains without setting Access-Control-Max-Age forces browsers to execute an HTTP OPTIONS preflight request before every reconnect attempt. Include explicit Access-Control-Max-Age headers.
- **Server-Sent Events HTTP2 Max Concurrent Streams Limit**: Opening multiple Server-Sent Events streams over a single HTTP2 connection hits the browser or server concurrent streams limit. Share a single SSE stream across browser tabs using BroadcastChannel or SharedWorker.
- **Server-Sent Events NGINX Ingress Proxy Buffering Delay**: Routing Server-Sent Events through NGINX proxies without disabling response buffering causes events to be held in proxy memory buffers rather than streamed immediately to clients. Include X-Accel-Buffering no headers on SSE streams.
- **WebSocket Active Connection Mid-Session Auth Revocation Failure**: Validating authentication tokens only during the initial WebSocket HTTP upgrade handshake leaves active sockets open after user permissions are revoked. Periodically re-evaluate active socket authentication states.
- **WebSocket Half-Open TCP Connection Zombie Socket Leak**: Failing to send periodic ping/pong control frames allows silent network disconnections to stay open indefinitely on the server. Send ping frames every 30s and reap sockets missing pong responses.
- **WebSocket Unbounded Inbound Message Memory Exhaustion**: Accepting arbitrary inbound WebSocket message frame sizes allows malicious clients to crash server instances with large payload allocations. Set explicit max payload size bounds on WebSocket servers.
