# Candidate: High Frequency Context
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not use React Context for high-frequency updates (e.g., scroll position, mouse coordinates); use refs or specialized state libraries like Zustand.
Source Context: Scroll tracking provider
Evidence: Scrolling down the page felt incredibly janky because Context caused the entire component tree to render 60 times a second.
