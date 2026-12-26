---
id: technology/software/frontend/web-ui-and-state-part-2
pillar: technology
subdomain: frontend
tags: [react, state-management, routing, optimistic-ui, hydration]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.vue", "*.svelte"]
---
# Domain Playbook: Web Ui And State (Part 2)

*Covers: Additional edge cases overflowed from `web-ui-and-state.md`.*

## Map
- Identify modules, entry points, and configuration relevant to web ui and state (part 2).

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
- Do not mutate DOM nodes directly using `ref.current.appendChild` or `classList.add` in React, as this desyncs the Virtual DOM and causes rendering crashes.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Remember that mutating `ref.current` does not trigger a React re-render. Use state (`useState`) if the UI needs to update in response to the value change.
- Use memoized selectors (e.g., Reselect) to compute derived data on the fly rather than storing duplicate, pre-calculated arrays in the store.
- Store only normalized references (IDs) and essential UI state in Redux; avoid dumping 50MB raw API responses directly into the global store.
- Do not rely on client-side route guards for security. Always verify the session and permissions on the server before rendering sensitive data.
- Do not store massive objects or images in the HTML5 History API state object (`window.history.pushState`), as browsers enforce strict size limits (e.g., 640KB).
- Manually capture and restore `scrollTop` values for internal overflowing `<div>` containers, as browsers only natively restore scroll position for the main `window`.
- Implement Scroll Restoration in Single Page Applications so users return to their previous scroll position when hitting the browser back button.
- Add route parameters (e.g., ID) to component dependency arrays (useEffect) to ensure data re-fetches when navigating between items of the same type.
- Do not update component state unconditionally during render; derive values in render or move state changes to an event handler or effect, or React will repeatedly render until it fails.
- Do not generate rendered IDs with `Math.random()`; use deterministic IDs or the framework's stable ID hook so server markup and client hydration produce the same attributes.
- Executing rapid asynchronous search requests without canceling previous in-flight requests allows slow earlier responses to overwrite newer search results. Use AbortController to cancel stale requests on input change.
- Passing inline object literals or inline functions as React Context value props causes every consuming component to re-render on every parent render. Wrap Context provider value objects in useMemo.
- Memoize complex object values provided to React Context to prevent cascading re-renders across the entire component tree.
- Calculate derived data directly during render rather than synchronizing multiple pieces of local state via effect hooks.
- Wrapping an entire web application shell in a single top-level React Error Boundary turns minor widget rendering exceptions into full white-screen outages. Wrap individual feature widgets in granular Error Boundaries.
- Registering global window event listeners on component mount without removing them on unmount causes memory leaks -> Return cleanup function calling removeEventListener in useEffect hook.
- Calling history pushState on every search input keystroke populates browser back history with single character states -> Use history replaceState or debounce URL search parameter updates.
- Use discriminated unions or state machines instead of multiple boolean flags to prevent impossible overlapping UI states.
- Break massive global state objects into smaller, independent stores or slices to prevent unrelated updates from triggering widespread component evaluation.
- Always use immutable update patterns (or tools like Immer) when updating state to ensure React triggers re-renders.
- Applying optimistic UI updates without storing a pre-mutation snapshot causes permanent state desynchronization if the backend API mutation fails. Capture pre-mutation state snapshots to restore UI state on failure.
- Use abort controllers or monotonically increasing sequence IDs to ignore stale network responses in concurrent UI flows.
- Leaving React Query staleTime at default 0 causes redundant background refetches on every component mount and window focus. Set explicit staleTime for data that changes infrequently.
- Never store non-serializable values like Promises, class instances, or DOM elements in global state managers.
- Ensure state selectors return primitive values or use shallow equality functions when returning objects to prevent infinite render loops in Zustand or Redux.
- Use the `get()` function provided by state management libraries inside asynchronous actions instead of referencing state variables from the outer closure.
- Ensure that components re-initialize or update their internal state if the externally provided initial prop changes significantly.
- Subscribing to global state stores using inline object instantiation in state selectors forces component re-renders on every store change. Use memoized selectors to maintain reference stability.
- Mutating entity records on the server without explicitly invalidating or revalidating matching SWR or React Query cache keys leaves users seeing stale cached data. Call mutate or invalidateQueries after successful API mutations.
- Failing to attach catch handlers or try-catch blocks to floating async promises triggers unhandled rejection events that can break error tracking and UI state. Register global unhandledrejection listeners.
- Invoking component state setters from async promise callbacks after a component has unmounted triggers React memory leak warnings and unexpected state updates. Use cleanup flags to skip state updates on unmounted components.
- Storing filter or pagination state in React component state instead of URL search parameters loses filter context on page refresh and social sharing. Synchronize interactive filter state bi-directionally with URL query parameters.
- Use the URL as the single source of truth for filter states rather than maintaining duplicate local state.
- Omitting reactive state or prop variables from React useEffect dependency arrays creates stale closure bugs where handlers capture outdated state values. Include all referenced reactive values in dependency arrays.
- Including un-memoized object literals in useMemo dependency arrays invalidates the memoization cache on every render pass. Memoize dependency objects using useMemo or extract primitive dependency properties.
- Always wrap `<Suspense>` boundaries inside an `<ErrorBoundary>`. If a suspended promise rejects, the error will bubble up and crash the entire React tree if uncaught.
- Ensure that data fetching libraries integrated with Suspense throw promises that actually resolve or reject, and handle errors with Error Boundaries.
- Be aware that falling back to a Suspense boundary completely unmounts the children, destroying their local React state (`useState`) when they remount.
- Provide a fallback to document.execCommand("copy") or manual text selection if the modern navigator.clipboard API is blocked or unsupported.
- Gracefully handle the Permissions API "denied" state by providing manual input fallbacks rather than failing silently.
- Append cache-busting headers or timestamps to API fetch requests for rapidly changing data to bypass aggressive browser disk caches.
- Use a stable ID generation hook instead of Math.random to prevent React hydration errors.
- Use IntersectionObserver instead of debounced scroll event listeners for performant infinite scrolling and lazy loading.
- Prefix CSS custom properties (variables) specific to a microfrontend to prevent them from inadvertently overriding the host design system.
- Namespace custom events and explicitly remove listeners when a microfrontend unmounts to prevent zombie callbacks in the host container.
- Ensure microfrontends share a single synchronized routing instance or use memory routers for child apps to prevent browser history manipulation clashes.
- Listen to window.addEventListener("offline") and visually indicate network loss to prevent users from interacting with dead forms.
- Cache the previous state locally and revert deterministically if an optimistic mutation fails.
- Request sensitive browser permissions (Geolocation, Notifications) only after a clear user gesture and contextual explanation, never on page load.

