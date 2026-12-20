# Candidate: Liveness Probe Cascading Restart
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Configuring a Kubernetes liveness probe to query downstream database endpoints causes widespread pod restarts when the database experiences transient slowdowns. Fix: Restrict liveness probes strictly to internal in-memory health checks (/healthz/liveness) and use readiness probes for downstream dependency checks.
Source Context: writing Kubernetes deployment manifests for an API web application.
Evidence: A brief 10-second database query spike causes Kubernetes to restart all 20 web pods simultaneously, converting a minor slowdown into a complete outage.
