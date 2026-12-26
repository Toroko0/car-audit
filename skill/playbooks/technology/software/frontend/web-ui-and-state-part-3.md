---
id: technology/software/frontend/web-ui-and-state-part-3
pillar: technology
subdomain: frontend
tags: [react, state-management, routing, optimistic-ui, hydration]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.vue", "*.svelte"]
---
# Domain Playbook: Web Ui And State (Part 3)

*Covers: Additional edge cases overflowed from `web-ui-and-state.md`.*

## Map
- Identify modules, entry points, and configuration relevant to web ui and state (part 3).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Use refs to track the latest state values inside intervals to prevent stale closure bugs in functional components.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Use randomized jitter when applying exponential backoff to WebSocket reconnect attempts to prevent overwhelming the server after a drop.
- Close and re-establish WebSocket connections or send a re-auth frame when the primary HTTP session token is refreshed.
- Buffer incoming WebSocket events if the initial HTTP data fetch is still pending to prevent out-of-order state application.
- Implement a heartbeat/ping mechanism and automatically transition remote users to "offline" if a heartbeat is missed for 30 seconds.
- Implement exponential backoff (e.g., 1s, 2s, 4s, 8s) for WebSocket reconnections to prevent draining mobile battery during extended outages.
- Using the array `index` as a React `key` on a list that supports sorting, filtering, insertion, or deletion causes React to reuse stale component state and DOM inputs on the wrong item. Always use a stable unique item identifier as `key`.
- Omitting referenced state or props from a React `useEffect` dependency array (or silencing `exhaustive-deps`) traps the callback in a stale closure reading initial values. Include all reactive dependencies or use functional state updates (`setState(prev => ...)`).
- Rendering dynamic timestamps (`new Date()`) during SSR causes text content mismatch -> Use `suppressHydrationWarning` or defer date rendering to `useEffect`.
- Vite development server HMR WebSocket connection failing behind corporate proxies without explicit headers -> Configure HMR client port and protocol overrides.
- Guard dynamic client-only state such as localized date formatting or random IDs during server-side rendering to prevent React hydration mismatch warnings and UI text flickering.
- When a UI effect starts a fetch or timer without an AbortController or cleanup flag, rapid route changes resolve out-of-order responses onto stale state; pass an AbortSignal and ignore aborted or superseded responses.
- Calling `Object.keys()` or `Object.values()` on a TypeScript numeric `enum` returns both member names and reverse-mapped numeric keys, duplicating UI options and breaking schema checks. Prefer `as const` objects or explicit string enums.
- When attaching event listeners to global objects like window or document within a component lifecycle, do not use inline anonymous arrow functions; otherwise, the exact function reference is lost and cannot be removed during component unmount, causing memory leaks and duplicated event firing.
- When generating unique IDs for accessibility attributes (like aria-labelledby) in server-rendered applications, use a stable ID hook (like React useId); otherwise, generating random IDs with Math.random during render causes the server HTML to differ from the client HTML, triggering a hydration mismatch error and forcing a slow client-side re-render.
- When applying an optimistic UI update, use immutable state operations rather than direct mutation; otherwise, the original state reference is lost, making it impossible to correctly rollback the UI state if the subsequent network request fails.
- When providing a context value object or array, wrap it in useMemo; otherwise, parent re-renders create a new object reference, causing deep consumers to re-render unnecessarily and degrading performance.
- When handling ResizeObserver callbacks that modify DOM layout or component state, ensure the resulting changes do not trigger a subsequent resize of the observed element; otherwise, it creates an infinite feedback loop resulting in a ResizeObserver loop limit exceeded error.
- When passing a state variable to the value prop of an input element, ensure the initial state is strictly initialized to an empty string rather than undefined or null; otherwise, React will treat the input as an uncontrolled component initially and throw an error when it later switches to controlled upon the first state update.
- When synchronizing local state with URL search parameters, handle asynchronous routing history updates properly; rapid sequential changes to local state can overwrite each other if the component relies on stale URL state before the history stack completes its update.
- When writing custom state selectors in global stores, avoid returning newly allocated object literals or arrays directly, as reference inequality on every store update triggers infinite component re-renders.

