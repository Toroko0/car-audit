# Candidate: React useMemo Un-memoized Dependency Object Re-render Leak

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Including un-memoized object literals in useMemo dependency arrays invalidates the memoization cache on every render pass. Memoize dependency objects using useMemo or extract primitive dependency properties.
Source Context: React performance optimization hook and selector manager
Evidence: Component re-rendered on every state update despite wrap in useMemo because dependency object reference changed every render.
