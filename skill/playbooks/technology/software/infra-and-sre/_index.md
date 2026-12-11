# Infra & SRE Playbook Router

Routes audits of CI/CD pipelines, containers and Kubernetes, observability/alerting, and incident response / disaster recovery.

| Topic | Scope | Playbook |
| :--- | :--- | :--- |
| CI/CD & Deployments | Build determinism, pinned actions, canary/blue-green, rollbacks | `playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md` |
| Containers & K8s | Dockerfiles, probes, resource limits, PDBs, graceful shutdown | `playbooks/technology/software/infra-and-sre/containers-and-k8s.md` |
| Observability & Alerting | Logs, metrics, traces, SLO burn rates, alert fatigue control | `playbooks/technology/software/infra-and-sre/observability-and-alerting.md` |
| Incident Response & DR | Runbooks, Sev levels, failover drills, RTO/RPO, postmortems | `playbooks/technology/software/infra-and-sre/incident-response-and-dr.md` |
| Build Systems & Packaging | Gradle/Maven, npm, pyproject, Cargo, lockfiles, release parity | `playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md` |
| Gradle Version Catalog | `libs.versions.toml` alignment, catalog drift, plugin/runtime parity | `playbooks/technology/software/infra-and-sre/gradle-version-catalog.md` |