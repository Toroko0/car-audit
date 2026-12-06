---
id: technology/software/infra-and-sre/containers-and-k8s
pillar: technology
subdomain: software
tags: [kubernetes, docker, probes, graceful-shutdown, autoscaling]
---
# Domain Playbook: Containers & K8s

*Covers: Container images, Kubernetes manifests, liveness/readiness/startup probes, resource requests/limits, PDBs, and zero-downtime pod drains.*

## Map
- **Container image surface**: Minimal base (`distroless`/slim), non-root `UID`, multi-stage build, pinned digest, and `.dockerignore`.
- **Scheduling & isolation**: CPU/memory `requests` & `limits`, anti-affinity across AZs, `PodDisruptionBudget` (`minAvailable` / `maxUnavailable`).
- **Health probe triad**: `startupProbe` (slow boot) -> `readinessProbe` (traffic gating) -> `livenessProbe` (deadlock recovery only).
- **Shutdown & drain choreography**: `SIGTERM` + `preStop` sleep (`5-10s`) -> readiness flips false -> LB endpoints propagate -> in-flight requests drain -> exit `0` within `terminationGracePeriodSeconds`.
- **Autoscaling loop**: HPA/KEDA target metric (`CPU`/`RPS`/queue lag), stabilization window, and cluster node capacity headroom.

## Simulate
- **Zero-downtime rolling drain trace**: Send continuous `200 req/s` load during `kubectl rollout restart`; verify zero `502`/`503` errors by checking `preStop: sleep 5` runs before app closes listening socket (preventing kube-proxy/ALB endpoint removal race).
- **Liveness vs DB outage cascade test**: Simulate primary DB becoming unreachable for `20s`; verify `readinessProbe` drops pod from load balancer *without* `livenessProbe` killing and crash-looping every pod simultaneously.
- **Memory & OOMKill calculation**: Compare app heap flag (`NODE_OPTIONS=--max-old-space-size` / JVM `-Xmx`) against container `resources.limits.memory`; reserve `>= 20-25%` headroom for native allocations/buffers so container doesn't `OOMKill` (exit `137`) before GC runs.
- **Voluntary node drain check**: Evict a node (`kubectl drain`); verify `PodDisruptionBudget` keeps `>= 1` (or `>= 50%`) replicas ready and `topologySpreadConstraints` prevents all replicas from landing on one AZ/node.
- **Node PID & ephemeral disk check**: Verify container writes logs to `stdout` (not local file) and `/tmp` scratch usage has `emptyDir.sizeLimit` so one noisy pod cannot trigger `DiskPressure` node eviction.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| `livenessProbe` checks external DB/Redis | Transient downstream dependency blip | K8s kills all pods simultaneously -> self-inflicted cold-start outage |
| Missing `preStop` sleep during `SIGTERM` | Rolling deploy or scale-down under traffic | Pod closes port while kube-proxy/LB still routes packets -> `502` spike |
| Running container as `root` (UID 0) | Container runtime escape or volume permission bug | Elevated host privilege risk and blocked restricted PodSecurity |
| Missing `memory` limit or `CPU` throttling | CPU limit too tight (`100m`) or unlimited RAM | Tail latency explodes from CFS throttling, or OOM kills neighbor pods |
| Single replica or no `PodDisruptionBudget` | Routine cluster node upgrade / spot interruption | 100% service downtime during planned maintenance |
| Missing `.dockerignore` / multi-stage build | `.git`, `.env`, and dev tools copied into image | 2 GB bloated image, slow scale-up, and secret leakage in layers |
| `startupProbe` omitted on slow-booting app | App needs 45s to warm caches/JVM | Liveness probe kills pod at 30s -> infinite `CrashLoopBackOff` |

## Edge Cases
- **CPU `limits` causing latency spikes**: Setting strict CPU `limits` on latency-sensitive Go/Node APIs causes CFS quota throttling even when node CPU is 70% idle; set `requests` carefully and benchmark before capping CPU.
- **Node/DNS conntrack & `ndots:5`**: Default K8s `ndots:5` turns every external domain lookup (`api.example.com`) into 5 DNS queries; configure `ndots:2` or trailing dot to avoid CoreDNS saturation.
- **Read-only root filesystem failures**: Setting `readOnlyRootFilesystem: true` crashes apps trying to write `/tmp` caches unless explicit `emptyDir` mounts are provided.
- **Zombie PID 1 reaping**: Running app via shell wrapper (`sh -c "node ..."`) without `tini` or `exec` fails to forward `SIGTERM`, forcing `SIGKILL` after `30s` and dropping active connections.
- **PVC ReadWriteOnce multi-pod deadlock**: Rolling update with `maxSurge: 1` hangs in `ContainerCreating` when new pod cannot mount an RWO volume still attached to old pod; use `Recreate` or RWX.

## Personas
- **Rolling-Deploy 502 Hunter**: Sends 100 req/s continuously while Kubernetes replaces every pod one by one.
- **20-Second DB Blip**: Takes the shared database offline briefly and checks whether healthy pods survive or `CrashLoopBackOff`.
- **Noisy-Neighbor Log Flooder**: Writes 10 GB to `/tmp` or stdout inside a shared node without ephemeral storage limits.
- **Cluster Upgrade Evictor**: Drains 2 of 3 AZ nodes during business hours.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
