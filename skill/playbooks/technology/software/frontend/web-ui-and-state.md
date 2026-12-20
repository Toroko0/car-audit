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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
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
