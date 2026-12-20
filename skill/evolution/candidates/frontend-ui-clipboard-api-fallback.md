# Candidate: Async Clipboard API Failure
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Provide a fallback to document.execCommand("copy") or manual text selection if the modern navigator.clipboard API is blocked or unsupported.
Source Context: Copy to clipboard button
Evidence: The copy button did nothing on older browsers and inside certain secure enterprise environments.
