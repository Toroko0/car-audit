# Candidate: Unvalidated postMessage Origin
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Always explicitly verify the `event.origin` in `window.addEventListener("message")` to prevent malicious iframes or tabs from injecting commands.
Source Context: Iframe cross-origin communication
Evidence: A malicious site embedded the application in an iframe and sent a forged postMessage that triggered an unauthorized state change.
