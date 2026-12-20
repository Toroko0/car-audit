# Candidate: Missing Startup Probe
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Use a startup probe for legacy applications with slow initialization times to prevent liveness probes from killing them before they finish booting.
Source Context: Legacy monolithic application deployment
Evidence: The application took 60 seconds to boot, but the liveness probe killed it after 30 seconds, causing an infinite crash loop.
