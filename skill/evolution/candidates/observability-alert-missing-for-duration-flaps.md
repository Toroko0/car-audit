# Candidate: Paging Alerts Without For-Duration Window Flap on Transient Spikes
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Firing on-call paging alerts immediately on a single scraped sample without a pending duration window causes alert flapping during brief self-healing spikes and erodes responder trust. Configure an explicit sustained duration clause before transitioning alerts from pending to firing.
Source Context: Prometheus-compatible alerting configuration for production service latency
Evidence: A 20-second GC pause breaches an error threshold on one scrape interval and pages on-call engineers even though latency recovers before acknowledgement.
