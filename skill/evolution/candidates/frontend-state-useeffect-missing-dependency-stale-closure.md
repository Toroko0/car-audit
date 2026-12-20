# Candidate: React useEffect Missing Dependency Stale Closure Bug

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Omitting reactive state or prop variables from React useEffect dependency arrays creates stale closure bugs where handlers capture outdated state values. Include all referenced reactive values in dependency arrays.
Source Context: React custom hook event listener and effect handler
Evidence: Data sync handler inside useEffect operated on initial state value from component mount rather than updated state.
