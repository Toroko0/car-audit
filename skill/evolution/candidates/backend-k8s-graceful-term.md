# Candidate: Ignored SIGTERM Signal
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Trap SIGTERM signals in the application entrypoint to gracefully drain active requests before process exit.
Source Context: Node.js docker container
Evidence: Scaling down a deployment immediately killed inflight requests because the app did not listen for SIGTERM.
