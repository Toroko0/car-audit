# Candidate: React useEffect Object Dependency Loop
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid passing unmemoized inline object literals or arrays as dependency arguments to `useEffect` or `useCallback`, because new reference allocation on every render triggers infinite execution loops.
Source Context: React functional component managing data fetching effects
Evidence: A React component re-rendered in an infinite loop, freezing the browser tab because an object literal `{ filter }` was passed directly into the `useEffect` dependency array.