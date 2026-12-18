# Candidate: Global Event Bus Leak
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Namespace custom events and explicitly remove listeners when a microfrontend unmounts to prevent zombie callbacks in the host container.
Source Context: Cross-app communication bus
Evidence: Emitting a "cart_updated" event fired 5 times because the checkout microfrontend did not clean up its listeners upon unmounting.
