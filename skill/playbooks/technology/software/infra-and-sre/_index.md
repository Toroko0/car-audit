# Infra & SRE Playbook Router

Routes audits of CI/CD pipelines, containers and Kubernetes, observability/alerting, and incident response / disaster recovery.

| Topic | Scope | Playbook |
| :--- | :--- | :--- |
| CI/CD & Deployments | Build determinism, pinned actions, canary/blue-green, rollbacks | `playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md` |
| Containers & K8s | Dockerfiles, probes, resource limits, PDBs, graceful shutdown | `playbooks/technology/software/infra-and-sre/containers-and-k8s.md` |
| Observability & Alerting | Logs, metrics, traces, SLO burn rates, alert fatigue control | `playbooks/technology/software/infra-and-sre/observability-and-alerting.md` |
| Incident Response & DR | Runbooks, Sev levels, failover drills, RTO/RPO, postmortems | `playbooks/technology/software/infra-and-sre/incident-response-and-dr.md` |
| Build Systems & Packaging | Gradle/Maven, `libs.versions.toml`, npm, pyproject, Cargo, lockfiles | `playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md` |
| Cloud IaC & FinOps | Terraform/Pulumi/CDK, remote state locking, IAM least privilege, cost caps | `playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md` |
| Networking, DNS & TLS | DNS records/TTLs, TLS chains, reverse proxies, CORS/HSTS, mTLS | `playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md` |
| Automated Testing & QA | Test isolation, determinism, mocking boundaries, flake elimination | `playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md` |
| **Cloud Iac And Finops (Part 2)** | Additional edge cases overflowed from `cloud-iac-and-finops.md`. | `playbooks/technology/software/infra-and-sre/cloud-iac-and-finops-part-2.md` |
| Feature Flags & Rollouts | Fail-closed defaults, per-flag salts, kill-switch TTLs, expiry, stateful rollback | `playbooks/technology/software/infra-and-sre/feature-flags-and-progressive-rollouts.md` |
