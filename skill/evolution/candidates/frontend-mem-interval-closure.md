# Candidate: Interval Stale Closure Leak
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Clear setInterval handles inside the cleanup function of a React useEffect hook to prevent background execution and memory leaks.
Source Context: Dashboard polling hook
Evidence: Navigating away from the dashboard left the polling interval running in the background, consuming API quota and RAM.
