# Candidate: Zombie Worker State
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not store global variables in the Service Worker file scope. They will be destroyed and reset randomly whenever the browser terminates the background thread.
Source Context: Service worker message handler
Evidence: Push notifications stopped being processed because the developer stored the user token in a simple `let` variable that reset to null.
