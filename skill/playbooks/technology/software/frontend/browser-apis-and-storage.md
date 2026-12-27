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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Avoid persisting large or unbounded application state trees directly into browser `localStorage` without size limits or TTL pruning, as exceeding the 5MB storage quota throws unhandled `QuotaExceededError` exceptions.
- Explicitly call `track.stop()` on all MediaStream tracks and `close()` on the RTCPeerConnection during component teardown to free hardware resources.
- Always wrap `JSON.parse(localStorage.getItem(...))` in a try-catch block to prevent application crashes from corrupted or manually edited storage data.
- Avoid reading or writing massive objects (e.g., > 1MB) to `localStorage`, as it is a synchronous API that blocks the main thread.
- Calling `localStorage.setItem()` without a `try/catch` throws `QuotaExceededError` or `SecurityError` in restricted embedded webviews and crashes the UI; wrap storage access in a safe fallback helper.
- Explicitly bypass the Service Worker cache for HTTP 206 Partial Content range requests (like video streaming) to prevent playback breakage.
- Calling `URL.createObjectURL(blob)` in a SPA without calling `URL.revokeObjectURL(url)` pins the entire `Blob` or `File` in browser memory until the document unloads. Revoke the URL in the component cleanup or immediately after load/download completes.
- Guard both access to `localStorage` and its read/write calls because restricted webviews and exhausted quotas can throw synchronously; fall back to in-memory state when persistence is unavailable.
- Wrap `localStorage.setItem` in try-catch blocks to prevent application crashes when the browser disk is full or the user is in strict Private Browsing mode.
- Only trigger `skipWaiting()` in a Service Worker after explicitly prompting the user to reload, avoiding catastrophic mid-session asset mismatches.
- Explicitly call `gl.deleteTexture()` and `gl.deleteBuffer()` when destroying WebGL scenes, as JavaScript garbage collection does not free GPU memory.
- Monitor `iceconnectionstatechange` to detect when a call falls back to a TURN relay, and dynamically lower video bitrates to prevent server saturation.
