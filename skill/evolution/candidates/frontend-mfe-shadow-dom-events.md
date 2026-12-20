# Candidate: Shadow DOM Event Retargeting
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Be aware that events bubbling out of a Shadow DOM are retargeted; the `event.target` will appear to be the host element, breaking naive event delegation.
Source Context: Web Components microfrontend
Evidence: Analytics click tracking broke because every click inside the microfrontend appeared to originate from the top-level `<my-app>` container.
