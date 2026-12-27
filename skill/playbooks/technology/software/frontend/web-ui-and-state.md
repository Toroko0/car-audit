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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Do not store massive objects or images in the HTML5 History API state object (`window.history.pushState`), as browsers enforce strict size limits (e.g., 640KB).
- Rendering dynamic timestamps (`new Date()`) during SSR causes text content mismatch -> Use `suppressHydrationWarning` or defer date rendering to `useEffect`.
- Always wrap `<Suspense>` boundaries inside an `<ErrorBoundary>`. If a suspended promise rejects, the error will bubble up and crash the entire React tree if uncaught.
- Use the functional updater form (`setState(prev => prev + 1)`) inside `setInterval` or event listeners within effects to bypass stale closures.
- **Ancestor overflow: hidden Breaks position: sticky**: Applying `overflow: hidden` or `overflow-x: hidden` to any ancestor of a `position: sticky` element silently disables sticky positioning; use `overflow: clip` on ancestors instead.
- Never `await` a network request or setTimeout inside an IndexedDB transaction. The browser auto-commits the transaction when the event loop is empty.
- Using the array `index` as a React `key` on a list that supports sorting, filtering, insertion, or deletion causes React to reuse stale component state and DOM inputs on the wrong item. Always use a stable unique item identifier as `key`.
- Use an `ignore` flag inside the `useEffect` cleanup function to discard stale asynchronous responses and prevent race conditions.
- Do not mutate DOM nodes directly using `ref.current.appendChild` or `classList.add` in React, as this desyncs the Virtual DOM and causes rendering crashes.
- Do not generate rendered IDs with `Math.random()`; use deterministic IDs or the framework's stable ID hook so server markup and client hydration produce the same attributes.
- Be aware that events bubbling out of a Shadow DOM are retargeted; the `event.target` will appear to be the host element, breaking naive event delegation.
- Limit the use of `forwardRef` and `useImperativeHandle` to focus management, animations, or strict DOM measurements; prefer declarative state for component communication.
