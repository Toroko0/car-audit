# Candidate: Stale State in setInterval
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use the functional updater form (`setState(prev => prev + 1)`) inside `setInterval` or event listeners within effects to bypass stale closures.
Source Context: Countdown timer component
Evidence: The timer ticked down from 10 to 9, and then stayed at 9 forever because the interval captured the initial state of the component.
