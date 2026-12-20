# Candidate: SSR React Hydration Mismatch Re-Render Flap

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Rendering dynamic values like new Date() during Server-Side Rendering causes client hydration mismatch warnings and forces full DOM node re-renders. Defer browser-only dynamic values until post-hydration hooks.
Source Context: SSR React page component and hydration renderer
Evidence: Server and client HTML mismatch on timestamp field discarded SSR DOM tree and forced expensive client re-render.
