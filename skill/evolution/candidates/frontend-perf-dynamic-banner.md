# Candidate: Dynamic Top Banners
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Render dynamic top-of-page banners (like cookie notices or promos) using position: fixed or overlay them, rather than pushing the DOM flow down.
Source Context: Global cookie consent banner
Evidence: The delayed rendering of a promotional banner shifted the entire application layout down by 50px, ruining the CLS score.
