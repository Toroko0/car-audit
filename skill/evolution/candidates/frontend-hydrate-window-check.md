# Candidate: typeof window Hydration Mismatch
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid conditionally rendering different DOM structures on the first pass based on `typeof window !== "undefined"`; wait for the first `useEffect` to safely render client-only logic.
Source Context: Responsive navigation component
Evidence: The server rendered the mobile menu, but the desktop client threw a hydration error because the DOM structures completely differed.
