---
id: technology/software/frontend/browser-apis-and-storage
pillar: technology
subdomain: frontend
tags: ["frontend", "indexeddb", "pwa", "webrtc", "canvas"]
file_types: ["*.ts", "*.tsx", "*.js"]
---
# Domain Playbook: Browser APIs, Storage & Realtime Web

*Covers: IndexedDB, Service Workers/PWA, WebRTC, Canvas/WebGL, localStorage, Workers, and media APIs.*

## Map
- Map browser storage reads/writes, service worker caches, WebRTC peer lifecycles, and canvas contexts.

## Simulate
- Simulate private browsing quota errors, tab backgrounding, offline mode, and lost WebGL contexts.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled `QuotaExceededError` | Raw `localStorage.setItem` | Uncaught app crash |
| Unclosed media tracks | Missing `track.stop()` | Camera LED stays on |

## Edge Cases
- Check `IDBTransaction` auto-commit across `await` and `createObjectURL` revocation.

## Personas
- **Offline / Private-Mode User**: Hits storage restrictions and stale service worker caches.

## Line-Level & Implementation Checks
- Verify cleanup of `IntersectionObserver`, `ResizeObserver`, workers, and WebGL textures.

## Verification Commands
```bash
npm run build
```

## Learned Edge Cases
- Always call URL.revokeObjectURL() when dynamically created media blobs are no longer needed to prevent severe memory leaks.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Iterate over all MediaStream tracks and call track.stop() explicitly when ending a video call to release the hardware camera light.
- Ensure client-side checkout flows correctly handle "requires_action" API responses and render the necessary 3D Secure authentication iframes or redirects.
- Never store raw Primary Account Numbers (PANs) or CVVs in React state or Redux; always use secure, iframe-based tokenization elements (like Stripe Elements).
- Explicitly set canvas width and height to 0 and remove it from the DOM when destroying WebGL contexts to force garbage collection.
- Debounce window resize events before adjusting canvas internal dimensions, as modifying canvas dimensions wipes the drawing buffer synchronously.
- Executing heavy synchronous data transformations in event handlers blocks the browser main thread and degrades Interaction to Next Paint. Break long tasks into microtasks using scheduler.yield or web workers.
- Guard both access to `localStorage` and its read/write calls because restricted webviews and exhausted quotas can throw synchronously; fall back to in-memory state when persistence is unavailable.
- Awaiting microtasks or network fetches inside active IndexedDB transaction blocks causes the browser to auto-commit and abort the transaction. Complete all async network fetches before opening IndexedDB transactions.
- Storing large data payloads or offline drafts in localStorage without wrapping setItem calls in try-catch blocks causes QuotaExceededError crashes. Catch storage quota exceptions and purge old cached entries.
- Wrap localStorage.setItem in try-catch blocks to gracefully handle Safari private mode or disk quota limits.
- Logging out of a web application in one browser tab without synchronizing authentication state across open tabs allows secondary tabs to execute unauthorized mutations. Listen to storage events to sync logout state.
- Storing user authentication session data in sessionStorage expecting it to share across browser tabs causes unexpected re-authentication prompts in newly opened tabs. Use localStorage with explicit expiry for cross-tab sessions.
- Updating local application state without listening for window storage events causes open browser tabs to desynchronize -> Subscribe to window storage event to sync state across browser tabs.
- Do not rely on cross-origin iframes sharing localStorage with the top-level site, as modern browsers partition storage to prevent tracking.
- Be aware that Safari’s ITP caps the lifespan of client-side cookies (document.cookie) to 7 days, affecting long-term persistence.
- Always wrap `JSON.parse(localStorage.getItem(...))` in a try-catch block to prevent application crashes from corrupted or manually edited storage data.
- Wrap `localStorage.setItem` in try-catch blocks to prevent application crashes when the browser disk is full or the user is in strict Private Browsing mode.
- Wrap localStorage and sessionStorage write operations in try-catch blocks to safely fallback when the browser throws a QuotaExceededError.
- Avoid reading or writing massive objects (e.g., > 1MB) to `localStorage`, as it is a synchronous API that blocks the main thread.
- Include a schema version key in cached local storage data and actively purge or migrate old keys when deploying breaking state structure changes.
- Implement cache eviction policies (e.g., max entries, max age) in the Service Worker install phase to prevent hitting browser storage quotas.
- Explicitly bypass the Service Worker cache for HTTP 206 Partial Content range requests (like video streaming) to prevent playback breakage.
- Do not store global variables in the Service Worker file scope. They will be destroyed and reset randomly whenever the browser terminates the background thread.
- Ensure backend APIs and UI states handle scenarios where users Shift-Reload (hard refresh), which completely bypasses the Service Worker cache.
- Only trigger `skipWaiting()` in a Service Worker after explicitly prompting the user to reload, avoiding catastrophic mid-session asset mismatches.
- Ensure stale-while-revalidate strategies in Service Workers do not trigger infinite network loops for missing (404) assets.
- Handle QuotaExceededError exceptions gracefully by triggering an LRU eviction of cached data rather than crashing the application.
- Do not await asynchronous network calls inside an active IndexedDB transaction, as the browser will auto-close the transaction when the microtask queue empties.
- Listen for the "versionchange" event and close open database connections immediately to allow background tabs to upgrade the schema.
- Monitor Media Source Extensions (MSE) buffer health and manually evict old video segments to prevent QuotaExceeded memory crashes on long streams.
- Explicitly call `gl.deleteTexture()` and `gl.deleteBuffer()` when destroying WebGL scenes, as JavaScript garbage collection does not free GPU memory.
- Implement Trickle ICE to exchange candidates sequentially as they are found, rather than blocking the call initiation waiting for the gathering state to complete.
- Implement Trickle ICE to send candidates to the peer immediately as they are discovered, drastically reducing the time required to establish a WebRTC connection.
- Explicitly call `track.stop()` on all MediaStream tracks and `close()` on the RTCPeerConnection during component teardown to free hardware resources.
- Always provision and configure a TURN server (relay) alongside STUN servers to guarantee connection success across strict enterprise symmetric NATs.
- Monitor `iceconnectionstatechange` to detect when a call falls back to a TURN relay, and dynamically lower video bitrates to prevent server saturation.
- Always provision and configure TURN servers alongside STUN servers to guarantee WebRTC connectivity across strict symmetric NATs and corporate firewalls.
- Always explicitly call `worker.terminate()` when the associated component unmounts to prevent background threads from accumulating and leaking memory.
- Be aware that passing massive objects to Web Workers involves structured cloning, which blocks the main thread; use Transferable Objects (like ArrayBuffer) when possible.
- Implement robust message passing and unique message IDs to ensure the UI state stays perfectly synchronized with asynchronous worker results.
- Tag optimistic mutations with client-side UUIDs and reconcile them against incoming WebSocket broadcasts to prevent jarring UI snap-backs.
- Guest checkout sessions may expire during a long checkout process (e.g., finding credit card, checking address). Provide a visual warning before session expiry and gracefully save or restore cart state using local storage to prevent data loss.
- Calling `localStorage.setItem()` without a `try/catch` throws `QuotaExceededError` or `SecurityError` in restricted embedded webviews and crashes the UI; wrap storage access in a safe fallback helper.
- Avoid persisting large or unbounded application state trees directly into browser `localStorage` without size limits or TTL pruning, as exceeding the 5MB storage quota throws unhandled `QuotaExceededError` exceptions.
- Calling `URL.createObjectURL(blob)` in a SPA without calling `URL.revokeObjectURL(url)` pins the entire `Blob` or `File` in browser memory until the document unloads. Revoke the URL in the component cleanup or immediately after load/download completes.
- When performing IndexedDB operations within a transaction, do not await non-database asynchronous tasks (like fetch or setTimeout) before completing the database requests; otherwise, the microtask queue empties and the browser auto-commits or aborts the transaction before the next database operation can be enqueued.
- When writing large JSON objects or caching offline data to localStorage or sessionStorage, wrap the setItem call in a try-catch block; otherwise, exceeding the browser domain quota throws a QuotaExceededError that can crash the application or break the state update cycle.
- Incrementing IndexedDB schema versions without closing stale connections in onversionchange leaves new tabs hung forever waiting for upgrade locks. Handle blocked events gracefully and notify older tabs to reload.
- Calling localStorage setItem without catching QuotaExceededError crashes client apps in private browsing modes or when cached payloads fill browser origin limits; wrap storage writes in try-catch with graceful in-memory fallback.


- **[IndexedDB Blob Overwrite & In-Flight Prune Race]**: Never overwrite an existing IndexedDB blob key in place when snapshots or duplicated records can share the ID (mint immutable IDs on new uploads), and exclude in-flight blob IDs written before parent state commits from delayed orphan-blob pruning.
