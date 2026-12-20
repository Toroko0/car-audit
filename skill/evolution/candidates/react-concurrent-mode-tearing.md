# Candidate: React Concurrent Mode Tearing

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Using mutable external state without tearing protection in React concurrent rendering features causes inconsistent UI states across the screen during yields. Utilize specific hooks for external stores.
Source Context: State Management
Evidence: During time-sliced rendering, external state mutations before commit cause older components to render with old state and newer components with new state.
