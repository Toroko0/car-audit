# Candidate: Monolithic Context
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Split UI state (e.g., modal open) and Domain state (e.g., user data) into separate Contexts to minimize render blast radius.
Source Context: Mega-store React Context
Evidence: Opening a dropdown menu forced a re-render of the complex data grid because they shared the same monolithic Context.
