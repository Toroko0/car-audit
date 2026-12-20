# Candidate: Search Input Browser History Bloat
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling history pushState on every search input keystroke populates browser back history with single character states -> Use history replaceState or debounce URL search parameter updates.
Source Context: Search filter component synchronizing input query text with URL query parameters
Evidence: User typing search query populates browser back button history with dozens of intermediate single character URLs
