---
id: technology/software/infra-and-sre/containers-and-k8s
pillar: technology
subdomain: software
tags: [kubernetes, docker, probes, graceful-shutdown, autoscaling]
file_types: ["Dockerfile", "Dockerfile.*", "docker-compose*.yml", "*.yaml", "*.yml", "Chart.yaml", "helmfile.yaml"]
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

## Line-Level & Implementation Checks
- **Non-root `USER` & pinned base digests**: Verify `Dockerfile` sets an explicit non-root `USER`, pins base images by `@sha256:...` or versioned slim tag (never `:latest`), and pairs with a `.dockerignore` excluding `.git`/`.env`.
- **PID 1 signal forwarding & `preStop` drain**: Check `ENTRYPOINT`/`CMD` uses exec-form `["node", "server.js"]` (or `tini`), and K8s manifests define `lifecycle.preStop.exec` (`sleep 5`) + `terminationGracePeriodSeconds`.
- **Probe separation & securityContext**: Confirm `livenessProbe` hits a local in-process `/healthz` (never external DB), `readinessProbe` checks dependencies, and `securityContext` sets `allowPrivilegeEscalation: false` + `readOnlyRootFilesystem: true`.
- **Memory headroom & `PodDisruptionBudget`**: Verify JVM/Node heap flags (`-Xmx` / `--max-old-space-size`) are `<= 75-80%` of `resources.limits.memory` and multi-replica deployments include a `PodDisruptionBudget`.

## Verification Commands
- `hadolint Dockerfile` — checks Dockerfile best practices, pinned packages, and non-root user rules.
- `kubeconform -strict k8s/` (or `helm lint chart/`) — validates Kubernetes/Helm YAML schemas against target K8s API versions.
- `trivy config .` — scans Dockerfiles and K8s manifests for securityContext and privilege misconfigurations.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Strict Affinity Scheduling Lock**: Use `preferredDuringSchedulingIgnoredDuringExecution` instead of strict `requiredDuringScheduling` for node affinities to prevent pods from remaining forever pending.
- **Conntrack Table Exhaustion**: Monitor and increase the nf_conntrack_max limit on Kubernetes nodes handling massive amounts of short-lived TCP connections (e.g., IoT gateways).
- **CoreDNS Bottleneck**: Enable NodeLocal DNSCache in large Kubernetes clusters to prevent CoreDNS from becoming a bottleneck during traffic spikes.
- **CFS Quota Latency Spike**: Avoid setting strict CPU limits on latency-critical applications; rely on CPU requests for scheduling and allow bursting to prevent CFS throttling.
- **CFS CPU Throttling**: Set CPU requests for baseline usage but remove strict CPU limits for latency-sensitive applications to avoid CFS throttling.
- **Exposed Docker Socket**: Never mount the Docker daemon socket into untrusted containers, as it grants full root-level control over the host node.
- **Ephemeral Storage Exhaustion**: Set ephemeral-storage requests and limits on pods that write temporary files to prevent them from filling up the underlying node disk.
- **MTU Mismatch in Overlay Network**: Ensure the MTU (Maximum Transmission Unit) of the container overlay network (e.g., Flannel, Calico) is slightly lower than the host network MTU to accommodate encapsulation overhead.
- **Ignored SIGTERM Signal**: Trap SIGTERM signals in the application entrypoint to gracefully drain active requests before process exit.
- **Ingress Timeout Mismatch**: Ensure ingress controller timeouts are slightly longer than application server timeouts to prevent opaque 504 Gateway Timeouts.
- **Liveness Probe Thread Starvation**: Run health check endpoints on a separate, dedicated HTTP server or thread pool so they remain responsive even if the main application pool is exhausted.
- **Cascading Liveness Failure**: Isolate liveness probes from downstream dependencies to prevent cascading pod restarts during external outages.
- Set ndots to 1 (or use Fully Qualified Domain Names with a trailing dot) for external API calls to prevent K8s from sequentially searching local cluster domains.
- Align JVM/V8 heap sizes with Kubernetes memory limits (e.g., -XX:MaxRAMPercentage=75) to prevent the OOMKiller from terminating the pod abruptly.
- Avoid failing readiness probes solely based on downstream database connectivity, unless the application is completely useless without it (prevents cascading rollout failures).
- Enforce a read-only root filesystem for containers and mount explicit temporary volumes for necessary runtime writes.
- Right-size pod resource requests to prevent node fragmentation, where nodes have plenty of aggregate CPU but no single node has enough contiguous capacity to schedule a large pod.
- Use connection pooling and keepalive to external APIs to prevent SNAT (Source Network Address Translation) port exhaustion on Kubernetes nodes.
- Use a startup probe for legacy applications with slow initialization times to prevent liveness probes from killing them before they finish booting.
- Use Pod Topology Spread Constraints to force Kubernetes to distribute pods evenly across availability zones to survive regional outages.
- Splitting `apt-get update` and `apt-get install` into separate `RUN` layers caches the package index independently, causing subsequent package additions to fail with 404 or install stale versions. Chain `apt-get update && apt-get install -y --no-install-recommends ... && rm -rf /var/lib/apt/lists/*` in one `RUN` instruction.
- Avoid running container processes as the default root user; explicitly create and switch to a non-privileged user in Dockerfiles and enforce `runAsNonRoot: true` in Kubernetes manifests.
- Running `COPY . .` in a Dockerfile without excluding `node_modules` or `venv` in `.dockerignore` copies host OS native addons into the Linux container, causing `invalid ELF header` or `Exec format error`. Add `node_modules` and `venv` to `.dockerignore`.
- Using shell form (`CMD node server.js`) wraps the process in `/bin/sh -c`, which does not forward `SIGTERM` to the child process on `docker stop` or pod eviction. Use exec form (`CMD ["node", "server.js"]`) or an init wrapper like `tini`.
- Using shell form `CMD app` instead of exec form `CMD ["app"]` in a Dockerfile runs `/bin/sh -c` as PID 1, which does not forward `SIGTERM` to the application and forces a `SIGKILL` after the grace period. Use exec form or `tini` as PID 1.
- Missing container resource requests and limits lead to noisy-neighbor node exhaustion; enforce mandatory QoS resource quotas.
- Setting initialDelaySeconds on Kubernetes readiness probes below container application warm-up time marks new pods ready prematurely. Tune initialDelaySeconds and add startupProbe configurations.
- Mounting a Kubernetes `ConfigMap` or `Secret` using `volumeMounts[].subPath` prevents `kubelet` from updating the mounted file when the `ConfigMap` changes. Mount the parent directory without `subPath` when live config reloads are required.
- Avoid running container processes as the default root user in Dockerfiles.
- Configure PodDisruptionBudgets for production services during node drain events.
- Define distinct startup and liveness probes in Kubernetes manifests to prevent premature kills.
- Pointing a Kubernetes `livenessProbe` at external databases or downstream services causes cascading pod restarts during transient dependency outages. Keep `livenessProbe` strictly local to process liveness and use `readinessProbe` for dependency checks.
- Set `resources.requests.memory` equal to `resources.limits.memory` for latency-sensitive or stateful pods rather than leaving requests unset or much lower than limits, because memory-overcommitted `Burstable` pods are evicted first under node memory pressure.
- Sending `SIGTERM` to a Kubernetes pod happens in parallel with `kube-proxy` and Ingress endpoint removal, so an app that closes its listening socket immediately drops in-flight requests with `502`. Add a 5-second `preStop` sleep before draining connections.
- Attaching a Kubernetes `HorizontalPodAutoscaler` targeting CPU utilization to a Deployment whose containers omit `resources.requests.cpu` prevents the HPA controller from computing utilization percentages, leaving scaling stuck at `unknown`. Always define `resources.requests.cpu` on autoscaled pods.
- Configuring a Kubernetes `livenessProbe` to query downstream databases or external APIs causes kubelet to kill and restart healthy pods during transient dependency blips. Reserve `livenessProbe` for local process liveness and use `readinessProbe` for dependency checks.
- Configuring a tight `livenessProbe` on a JVM or ML container that takes 45+ seconds to initialize causes kubelet to kill and restart the pod in a `CrashLoopBackOff` before it ever becomes ready. Add a `startupProbe` with sufficient `failureThreshold` to guard initialization.
- Always configure a PodDisruptionBudget specifying minimum available replicas for production services to prevent cluster node draining from evicting all application pods simultaneously.
- Always define distinct `startupProbe`, `livenessProbe`, and `readinessProbe` configurations in Kubernetes manifests to prevent liveness probes from killing slow-starting containers prematurely.
- Deploying Kubernetes pods without `resources.requests.memory` and `resources.limits.memory` places them in the `BestEffort` QoS class, causing kubelet to evict them first—or let a single leaky pod OOMKill neighboring node workloads. Set explicit memory requests and limits on every container.
- Running stateless or quorum services in Kubernetes without a `PodDisruptionBudget` (`minAvailable` or `maxUnavailable`) allows cluster-autoscaler scale-downs or node upgrades to evict all replicas simultaneously. Define a `PodDisruptionBudget` for every multi-replica service.
- Heavy database schema migrations blocking startup hooks cause Kubernetes liveness probes to kill pods prematurely -> Separate migration jobs from application liveness checks.
- Closing the HTTP listener immediately upon receiving SIGTERM in Kubernetes races with asynchronous endpoint removal in kube-proxy and ingress controllers, causing 502 errors. Add a preStop sleep hook before graceful server shutdown so load balancers drain traffic first.
- Running chatty application containers with default unlimited JSON log files exhausts node root filesystem storage under error loops, evicting healthy co-located workloads. Configure explicit log-rotation size and file-count caps at the container runtime level and ship logs asynchronously to external storage.
- Leaving a scheduled Kubernetes CronJob on the default Allow concurrency policy lets slow batch runs overlap on subsequent ticks, exhausting cluster CPU and database connections. Set concurrencyPolicy to Forbid or Replace and configure activeDeadlineSeconds explicitly.
- Pointing Kubernetes liveness probes at external dependencies restarts otherwise healthy application pods during transient DB hiccups and worsens recovery load. Reserve liveness checks for local process deadlock and put dependencies in readiness probes.
- When multi-replica services omit a PodDisruptionBudget, voluntary node drains during cluster upgrades can terminate all healthy pods at once; define minAvailable or maxUnavailable on every critical deployment.
- Add a preStop sleep hook shorter than terminationGracePeriodSeconds on Kubernetes web services so pods stop accepting new traffic and finish in-flight requests before receiving SIGTERM. Immediate shutdown races with endpoint removal across kube-proxy and ingress controllers, causing transient 502 errors during rolling deploys.

- Size `terminationGracePeriodSeconds` strictly greater than the `preStop` hook duration plus worst-case `SIGTERM` drain time; Kubernetes counts `preStop` against the same grace period before sending `SIGKILL`.
