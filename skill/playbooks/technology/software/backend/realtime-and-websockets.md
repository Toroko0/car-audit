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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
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
- Enabling permessage-deflate WebSocket compression with default sliding window settings allocates up to 300KB per active connection, crashing high-concurrency servers. Tune clientNoContextTakeover and serverNoContextTakeover options.
- Buffering outbound WebSocket messages indefinitely for slow network clients consumes server RAM until worker nodes crash. Enforce maximum per-socket outbound buffer size caps and disconnect slow sockets.
- Failing to return the matched Sec-WebSocket-Protocol header in HTTP upgrade responses causes browser WebSocket clients to terminate connections. Validate and reflect requested subprotocols during HTTP handshake.
- Serialize a broadcast payload once before iterating over WebSocket clients and reuse the result; serializing the same object per client repeats work in proportion to room size.
- Streaming Server Sent Events through reverse proxies without disabling response buffering delays event delivery -> Include X Accel Buffering no header on SSE HTTP responses.
- Apply per-connection message-rate and frame-size limits after the WebSocket upgrade; limiting only the initial handshake leaves established connections open to message-flooding denial of service.
- Enabling permessage-deflate without disabling context takeover retains sliding window LZ77 buffers per socket causing server OOM -> Set server_no_context_takeover or tune window bits.
- Failing to send periodic WebSocket ping frames causes intermediate reverse proxies to silently drop idle connections -> Implement bi directional ping pong heartbeat timers with active termination.
- Maintaining WebSocket server connections without active ping-pong heartbeat intervals leaves dead client sockets open indefinitely. Implement a ping interval timer and terminate connections missing pong responses.
- Reconnecting WebSocket clients immediately upon connection drop causes server thundering herd crashes -> Apply randomized exponential backoff jitter on client reconnect logic.
- For multi-step Socket.IO or WebSocket handshakes behind a load balancer, use session affinity or shared pub/sub state so subsequent handshake requests reach a node that can continue the session.
- Batch WebSocket broadcasts and yield the event loop periodically. Synchronous fanout to 100k clients blocks other I/O.
- Close zombie connections by implementing application-level ping/pong heartbeats. Do not rely solely on TCP keepalive.
- Network latency spikes causing PUBACK packet loss during MQTT QoS 1 message transmission trigger automatic broker re-transmissions with DUP flag set; missing message deduplication handlers in client message processors causes duplicate state mutations. Enforce client-side packet identifier tracking with idempotent message processing.
- Broadcasting individual presence join and leave events during node failover or cluster rebalancing overwhelms client event queues and triggers CPU spikes. Batch and coalesce presence state transitions into periodic snapshot deltas during high-churn cluster events.
- Acquiring Redis locks in single-instance mode without Redlock fencing tokens allows concurrent critical section execution during failover -> Implement Read/Write fencing tokens verified at data store layer.
- Nginx closing Server-Sent Events (SSE) connections prematurely after 60 seconds due to default `proxy_read_timeout` settings -> Increase `proxy_read_timeout` and disable proxy buffering.
- Retrying failed webhook deliveries on fixed intervals overwhelms consumer endpoints during outages -> Implement exponential backoff with randomized jitter.
- Opening unthrottled Supabase Realtime subscriptions in client components on mount exhausts PostgreSQL publication connection limits -> Manage single shared channel subscriptions at application root.
- Emitting room broadcasts immediately after asynchronous socket join calls without awaiting adapter completion causes cluster nodes to drop messages for newly joined sockets. Await join promise resolution across Redis adapters before triggering room-scoped event broadcasts.
- Explicitly remove disconnected sockets from application rooms and tracking maps on disconnect events to prevent memory leaks and redundant broadcast message delivery to dead sockets.
- Maintaining WebSocket connections without application-level ping-pong heartbeats leaves half-open TCP sockets from dropped mobile clients consuming memory indefinitely. Send periodic ping frames and terminate connections that miss two consecutive pongs.
- Send periodic comment heartbeats (`: ping\n\n`) every 15 to 30 seconds over Server-Sent Events (SSE) connections to prevent reverse proxies and load balancers from dropping idle HTTP streams.
- Enabling HTTP response compression or proxy buffering on Server-Sent Events endpoints causes reverse proxies to buffer streamed text chunks until compression thresholds fill, stalling real-time event delivery. Disable response compression and set X-Accel-Buffering no on stream responses.
- Streaming high-volume telemetry events alongside latency-sensitive notifications over a single Server-Sent Events connection causes TCP buffer head-of-line blocking during transient network congestion. Separate low-latency alerts onto a dedicated connection or apply message prioritization and frame throttling.
- Asymmetric STOMP heartbeat negotiation where client timing parameters omit network transit jitter allowance causes brokers to forcibly terminate active client sessions during minor timer drift. Add a minimum 20% heartbeat grace period tolerance on server-side pong timeout evaluations.
- When WebRTC STUN candidate gathering stalls on restrictive firewalls, missing TURN server credentials or failing to set iceCandidatePoolSize causes peer connection establishment timeouts. Configure fallback TURN servers over TCP port 443 with short-lived ephemeral credentials.
- Do not place bearer tokens in WebSocket handshake query strings because proxies and servers commonly log full URLs; use a short-lived single-use ticket or another explicitly supported secure authentication mechanism.
- Accepting HTTP WebSocket upgrade requests without strictly checking the Origin header allows third-party browser contexts to establish authenticated WebSocket connections using ambient cookies. Validate the Origin header against an explicit allowed domain list during the HTTP upgrade handshake.
- Broadcaster loops pushing events to thousands of channel subscribers without checking per-socket backpressure cause slow subscribers to consume unbounded server memory. Monitor per-socket outbound queue length and disconnect consumers exceeding configured byte or message thresholds.
- Reusing static or low-entropy 32-bit masking keys across WebSocket client frames enables malicious reverse proxies to poison downstream cache headers via frame XOR alignment attacks. Ensure client libraries generate cryptographically secure random 4-byte mask keys for every transmitted frame.
- Perform authentication token validation during the initial WebSocket HTTP upgrade handshake rather than waiting for an incoming message, preventing unauthenticated connection slot exhaustion.
- Leaving WebSocket connections without periodic `ping`/`pong` heartbeats allows reverse proxies and NAT gateways to silently drop idle TCP connections without firing `close` events. Send periodic `ping` frames and close sockets that miss `pong` deadlines.
- Relying solely on TCP close events fails to detect silent mobile or proxy drops, leaking server connection slots and stalling client UIs; send periodic ping-pong heartbeats and recycle sockets that miss consecutive pong windows.
- Assuming quiet WebSocket connections stay healthy lets load balancers and carrier NATs close idle sockets silently without firing disconnect callbacks. Send periodic ping-pong heartbeats and reconnect with backoff on miss.
- Apply exponential backoff with full random jitter on every WebSocket client reconnect handler rather than retrying on a fixed short interval. Server restarts trigger synchronized connection storms that overload freshly booted edge nodes.
- Having thousands of disconnected WebSocket clients retry at identical fixed intervals creates synchronized spikes that knock recovering servers straight back down. Apply exponential backoff with random jitter.
- When disconnected clients retry on a fixed timer after a server restart, simultaneous reconnects overwhelm the fresh node immediately; use exponential backoff with randomized jitter on client reconnect loops.

