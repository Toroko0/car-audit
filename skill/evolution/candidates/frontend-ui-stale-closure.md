# Candidate: React Stale Closure in Intervals
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use refs to track the latest state values inside intervals to prevent stale closure bugs in functional components.
Source Context: Polling timer component
Evidence: The timer kept resetting to 0 because the interval captured the initial state.
