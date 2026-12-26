---
id: technology/software/frontend/web-ui-and-state
pillar: technology
subdomain: software
tags: [react, state-management, routing, optimistic-ui, hydration]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.vue", "*.svelte"]
---
# Domain Playbook: Web UI & State

*Covers: Client-side state architecture, server-cache sync (React Query/SWR), URL routing, optimistic updates, error boundaries, and race conditions.*

## Map
- **State ownership**: URL search params (shareable filters/page) vs server cache (fetched entities) vs ephemeral local UI state (modals, drafts).
- **Async lifecycle**: Loading -> success -> empty -> partial/stale -> error -> retry -> abort on unmount/key change.
- **Mutation & optimistic path**: Optimistic snapshot -> API call -> settle/invalidate or rollback + toast on failure.
- **Navigation & persistence**: Deep-linkable routes, back/forward history, multi-tab storage sync, and unsaved-changes guards.
- **Isolation boundary**: Error boundaries per widget/route so one failing panel doesn't white-screen the entire shell.

## Simulate
- **Rapid filter/search race trace**: Type `"a"` (`400ms` response) then `"ab"` (`80ms` response); verify `AbortController` or request-sequence check discards `"a"` when it resolves after `"ab"` instead of overwriting newer results.
- **Optimistic rollback trace**: Toggle a favorite or reorder a list while offline (`503`); verify UI cleanly rolls back to the exact pre-mutation snapshot and surfaces a non-destructive retry action.
- **Deep-link & hard-refresh test**: Copy URL after applying 3 filters, sorting, and paging to page 4, then hard-reload (`Ctrl+Shift+R`) in a fresh incognito tab; verify identical view renders (zero lost in-memory-only filter state).
- **Multi-tab auth/state skew**: Log out or switch tenant in Tab 1 while Tab 2 remains open and submits an action; verify `storage` event or `401` interceptor invalidates Tab 2 immediately.
- **Unmounted component & leak check**: Navigate rapidly back and forth 20 times across heavy views; verify zero `setState on unmounted` warnings, dangling intervals, or orphaned WebSocket listeners.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Duplicating server state in Redux/local state | Server mutates or another tab updates record | Stale UI diverges from backend until full page reload |
| Missing `AbortController` on search/tabs | User clicks Tab B before Tab A fetch finishes | Slow Tab A response overwrites Tab B screen content |
| Storing filters/pagination only in memory | User shares URL or hits browser Back button | Resets to page 1 with default filters; breaks deep-linking |
| Unbounded `useEffect` dependency loop | Object/array recreated every render in deps | Infinite API fetch storm and frozen browser tab |
| Missing granular error boundaries | One widget throws on `undefined.map` | Entire SPA crashes to blank white screen |
| Stale closure in event/interval handler | Timer or WS callback captures initial `state` | Mutations silently overwrite recent edits with initial values |
| Index-based list `key={idx}` on mutable lists | Item inserted, sorted, or deleted mid-list | Input focus and component state jump to wrong rows |

## Edge Cases
- **Timezone & locale formatting on SSR vs CSR**: Server renders UTC `toLocaleDateString()` while client browser renders `America/New_York`, triggering React hydration mismatch warnings; format dates deterministically or render local TZ after mount.
- **Browser Back/Forward cache (`bfcache`)**: Returning via Back button restores frozen JS state with expired auth tokens or stale timers; listen to `pageshow` (`event.persisted`) to revalidate.
- **Large integer IDs in JSON**: Parsing `64-bit` snowflake IDs as JS `number` truncates precision (`> 2^53 - 1`); serialize IDs as strings.
- **Double-invocation in React StrictMode**: Non-idempotent effects (analytics beacons, initial socket opens) fire twice in dev unless cleanup functions tear down properly.
- **Infinite scroll + Back navigation**: Clicking item #180 and pressing Back loses scroll offset and reloads from item #1 unless scroll/cursor state is restored.

## Personas
- **Impatient Tab-Switcher**: Clicks 5 navigation tabs in 1.5 seconds over a throttled 3G network.
- **URL-Sharing Power User**: Pastes a filtered dashboard link into Slack expecting teammates to see the exact same view.
- **Two-Tab Account Switcher**: Logs out of Personal and into Work in Tab 1 while leaving Tab 2 open on an edit form.
- **Offline Rollback Tester**: Triggers an optimistic delete right as Wi-Fi drops and inspects whether the item ghosts or cleanly restores.

## Line-Level & Implementation Checks
- **Effect cancellation & `AbortController`**: Verify async `useEffect` fetches create an `AbortController`, pass `signal` to `fetch`, and abort in the cleanup function (ignoring `AbortError`) to prevent stale-response overwrites.
- **Effect dependency & recomposition stability**: Check `useEffect` / `useMemo` / `useCallback` dependency arrays for inline object/array literals recreated every render, and verify mutable lists use stable entity IDs as `key={item.id}` (never `key={index}`).
- **Optimistic mutation rollback**: Confirm `onMutate` / optimistic state updates snapshot previous cache/state and restore it inside `onError` / `catch` while invalidating queries in `onSettled`.
- **URL state & SSR hydration parity**: Verify shareable filter/pagination state lives in URL search params, and date/locale formatting avoids SSR-vs-CSR mismatch (`suppressHydrationWarning` or client-mount formatting).

## Verification Commands
- `npx tsc --noEmit` — validates state types, discriminated unions, and nullability guards.
- `npx eslint .` (with `eslint-plugin-react-hooks`) — catches missing/unstable hook dependencies and stale closures.
- `npm test` — runs race-condition, optimistic-rollback, and URL-state persistence tests.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **CSS 100vw includes vertical scrollbar and causes horizontal overflow**: Setting `width: 100vw` on a full-bleed element when the page has a vertical scrollbar includes the scrollbar width, making the element wider than the viewport and triggering horizontal scroll. Use `width: 100%` instead of `100vw`.
- **CSS flex child overflows without min-width zero**: Placing long text or `text-overflow: ellipsis` inside a CSS flex child without `min-width: 0` fails to shrink because flex items default to `min-width: auto`, overflowing the container. Add `min-width: 0` on the flex child to allow truncation.
- **CSS position sticky broken by ancestor overflow hidden**: Setting `overflow: hidden` or `overflow-x: hidden` on any ancestor of a `position: sticky` element creates a scroll container that traps sticky positioning. Replace `overflow: hidden` with `overflow: clip` on ancestors or move the sticky element outside the overflow container.
- **Ancestor overflow: hidden Breaks position: sticky**: Applying `overflow: hidden` or `overflow-x: hidden` to any ancestor of a `position: sticky` element silently disables sticky positioning; use `overflow: clip` on ancestors instead.
- **CSS z-index ignored on position static elements**: Applying `z-index` to an element with default `position: static` outside a flex or grid container has no effect because `z-index` only applies to positioned elements and flex or grid items. Add `position: relative` when layering static elements.
- **CSS z-index Fails Across Isolated Stacking Contexts**: Setting `transform`, `opacity` < 1, or `filter` on a parent element creates a new CSS stacking context, trapping child `z-index: 9999` modals or tooltips behind sibling containers. Render overlays in a top-level portal outside transformed ancestors.
- **Login Redirect Loop**: Clear the "redirect_url" from local storage or URL parameters immediately after a successful authentication redirect to prevent infinite loops.
- **Silent Refresh Iframe Block**: Handle `X-Frame-Options` and partitioned cookie restrictions gracefully when using hidden iframes for silent OAuth2 token refresh.
- **Multi-Tab Auth Desync**: Listen to the `storage` event or use a `BroadcastChannel` to synchronize login/logout state across all open browser tabs instantly.
- **Frontend Debounce Stale Closure**: Creating a debounced search handler inside a component without ref-wrapping state captures initial closure values -> Store mutable state in useRef or update dependency arrays correctly.
- **Web History API State PushState Browser Back Desync**: Calling window.history.pushState without attaching a popstate window event listener desynchronizes client UI state from browser URL on back navigation. Listen for popstate events to sync client router state.
- **Broad Context Re-renders**: Split monolithic Context providers into smaller, logically grouped contexts to prevent unnecessary re-renders of unrelated components.
- Strictly adhere to exhaustive-deps linting rules to ensure effect hooks re-run when referenced state or props change.
- Use functional state updates or refs when accessing state inside debounced functions or event listeners to avoid stale closures.
- Wrap IndexedDB write operations in a try-catch and handle `QuotaExceededError` gracefully by falling back or prompting the user to clear space.
- Always attach `onerror` and `onabort` event handlers to IndexedDB transactions to catch and handle disk quota or schema constraint errors.
- Never `await` a network request or setTimeout inside an IndexedDB transaction. The browser auto-commits the transaction when the event loop is empty.
- Listen for the `versionchange` event on active database connections and immediately call `db.close()` so other tabs can apply schema migrations.
- Always unregister callbacks from global Event Buses or Pub/Sub instances when the subscribing component is destroyed.
- Clear setInterval handles inside the cleanup function of a React useEffect hook to prevent background execution and memory leaks.
- Use takeUntil or explicit unsubscribe() patterns on long-lived RxJS observables to prevent memory leaks in Single Page Applications.
- Memoize object-valued React Context provider values or split state from dispatch; allocating a new value object on each parent render notifies every consumer even when its contents are unchanged.
- Be aware that events bubbling out of a Shadow DOM are retargeted; the `event.target` will appear to be the host element, breaking naive event delegation.
- Catch dynamic import() errors to force a hard page reload when old JS chunks are deleted during a new deployment.
- Configure Access-Control-Max-Age on the server to cache CORS preflight OPTIONS requests and reduce client latency.
- Ensure all GraphQL responses include unique ID fields so the client-side normalized cache can correctly merge and update entities.
- Request only the strictly necessary fields in GraphQL queries rather than broadly selecting massive nested objects.
- Implement explicit client-side timeouts and fallback error states for network requests that hang indefinitely.
- Enable query batching in GraphQL clients to consolidate multiple simultaneous component queries into a single network request.
- Keep the pre-mutation value when applying an optimistic update and restore it if the request fails; otherwise the UI can continue showing a change the server rejected.
- Implement fallback logic or user notifications for Background Sync tasks, as the OS may terminate the Service Worker before the sync completes.
- Declare icons with the "maskable" purpose in the manifest to prevent Android from shrinking the icon into an ugly white circle.
- Provide a comprehensive set of correctly sized icons in the web app manifest to ensure valid installation across all mobile platforms.
- Serve the manifest.json file with the correct application/manifest+json content type and ensure it is valid, strictly-formatted JSON.
- Close MessageChannel ports explicitly when communication between the main thread and the Service Worker is complete to prevent memory leaks.
- Ensure the Service Worker includes at least a basic "fetch" event handler, as it is a strict requirement for PWA installability on Android.
- Avoid caching opaque responses (cross-origin without CORS) in Service Workers, as browsers heavily pad their storage quota limits.
- Only prompt for Push Notification permissions after a clear user gesture and contextual explanation, never immediately on page load.
- Implement `notificationclick` event listeners in the Service Worker to focus existing tabs or open specific URLs, otherwise clicking the notification does nothing.
- Only invoke `skipWaiting()` in the Service Worker if the new code is fully backwards compatible with the currently active open client tabs.
- Implement a reliable cache invalidation strategy in Service Workers to ensure users receive critical application updates promptly.
- Handle `pushSubscriptionchange` events to re-subscribe users transparently when browser vendors rotate push subscriptions or VAPID keys expire.
- Do not use React Context for high-frequency updates (e.g., scroll position, mouse coordinates); use refs or specialized state libraries like Zustand.
- Always wrap objects and arrays passed to React Context Providers in useMemo to prevent unnecessary re-renders of all consumers.
- Split UI state (e.g., modal open) and Domain state (e.g., user data) into separate Contexts to minimize render blast radius.
- Use the functional updater form (`setState(prev => prev + 1)`) inside `setInterval` or event listeners within effects to bypass stale closures.
- Never update a state variable inside a `useEffect` that is also listed in that effect's dependency array without a strict conditional exit.
- Use an `ignore` flag inside the `useEffect` cleanup function to discard stale asynchronous responses and prevent race conditions.
- Limit the use of `forwardRef` and `useImperativeHandle` to focus management, animations, or strict DOM measurements; prefer declarative state for component communication.
- Account for synthetic events from React portals bubbling through the React component tree even when their DOM nodes are elsewhere; stop propagation at the portal boundary or check the event target before triggering parent actions.


- **[Nested Modal Scroll-Lock Leak & Zombie Array Merge]**: Capture body `overflow` at module scope only when the modal stack transitions `0 -> 1` and restore at `1 -> 0` (never in per-instance cleanup closures). When clearing an optional ID-list field via `{ ...existing, ...updates }`, explicitly emit `[]` once async hydration completes so deleted references do not silently reappear.
