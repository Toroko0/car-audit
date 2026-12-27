---
id: technology/software/infra-and-sre/cloud-iac-and-finops-part-2
pillar: technology
subdomain: infra-and-sre
tags: ["infra-and-sre", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.ts", "*.tsx", "*.js", "*.css"]
---
# Domain Playbook: Cloud Iac And Finops (Part 2)

*Covers: Additional edge cases overflowed from `cloud-iac-and-finops.md`.*

## Map
- Identify modules, entry points, and configuration relevant to cloud iac and finops (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Evicting Kubernetes nodes during rolling cluster upgrades without defining PodDisruptionBudgets (PDB) allows all replicas of a microservice to be terminated concurrently. Fix: Define explicit PodDisruptionBudget manifests specifying minAvailable or maxUnavailable for all critical workloads.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Configuring an auto-scaling group without a hard, validated upper limit allows application infinite loops or layer 7 DDoS attacks to endlessly spin up expensive compute instances. Fix: Always set a strict max_size limit on auto-scaling groups and configure decoupled billing anomaly alarms.
- Attaching wildcard * action permissions to IAM service execution roles allows compromised workloads to access and destroy arbitrary cloud infrastructure. Fix: Scope IAM policies strictly to the exact API actions and specific Resource ARNs required by the application.
- When Terraform or IaC state files lack remote locking or get applied concurrently from multiple CI jobs, overlapping runs corrupt state metadata and drift live resources silently; enable remote state locking and serialize deployments per environment workspace.

