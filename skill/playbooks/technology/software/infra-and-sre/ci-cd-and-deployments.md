---
id: technology/software/infra-and-sre/ci-cd-and-deployments
pillar: technology
subdomain: software
tags: [cicd, deployments, rollback, github-actions, canary]
---
# Domain Playbook: CI/CD & Deployments

*Covers: Build pipelines, artifact immutability, release gates, canary/blue-green rollouts, environment promotion, and fast rollbacks.*

## Map
- **Build & provenance chain**: Source commit -> pinned runner/dependencies (`npm ci`) -> immutable digest artifact -> signed/attested promotion (`dev -> staging -> prod`).
- **CI permission & secret boundary**: Least-privilege `GITHUB_TOKEN`, fork PR isolation (`pull_request` vs `pull_request_target`), and environment approval gates.
- **Deployment strategy**: Rolling, blue-green, or canary (`5% -> 25% -> 100%`) with automated metric gates (5xx rate, p99 latency).
- **Schema & config coupling**: Feature flags decoupled from deploy; backward-compatible DB migrations run before code rollout.
- **Rollback path**: Instant traffic shift / artifact re-tag (`<= 5 min`) without rebuilding from source.

## Simulate
- **Bad-artifact canary & rollback trace**: Deploy a build with an injected `5%` HTTP `500` regression to canary; verify automated rollback triggers within `<= 3 min` and restores previous immutable image digest without waiting for a `15 min` CI rebuild.
- **Fork PR injection test**: Open a PR from an untrusted fork modifying `package.json` or build scripts; verify workflow uses `pull_request` (never `pull_request_target` checking out PR code), has `permissions: contents: read`, and exposes zero production deploy secrets.
- **Pinning & lockfile check**: Audit workflow actions (`uses: owner/repo@<40-char-sha>`) and dependency install (`npm ci` / `--frozen-lockfile`); flag mutable `@main`/`@v4` tags or `npm install` that silently pull unreviewed upstream code.
- **Cancel-in-progress & concurrency race**: Push 2 commits `10s` apart to `main`; verify deployment jobs queue (`cancel-in-progress: false` on prod deploy) rather than interleaving or cancelling mid-migration.
- **Zero-secret deploy dry-run**: Inspect workflow logs and artifacts for leaked env vars, debug dumps (`env`), or cached `node_modules` shared across PRs and `main`.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| `pull_request_target` checking out PR head | External contributor opens PR with malicious script | Full repo write + production secrets exfiltrated in CI |
| Rebuilding artifact per environment | Staging tests commit X; prod rebuilds fresh image | Dependency drift or flaky build ships untested code to prod |
| Cancelling in-progress prod deployments | Two merges land 30s apart on `main` | Mid-flight migration or Terraform apply killed, leaving locked state |
| Mutable action tags (`@main`) or no lockfile | Upstream action/package compromised or bumped | Supply-chain compromise or broken builds with zero code diff |
| Deploying broken migrations + code in one step | App fails healthcheck after destructive migration | Rollback of app binary fails because DB schema changed |
| Missing `concurrency` / Terraform state lock | Simultaneous pipeline runs | State corruption and split-brain cloud resources |
| "Rollback = revert commit + wait for CI" | Production outage during npm/Docker registry blip | 30-minute outage waiting for slow tests and builds to pass |

## Edge Cases
- **Cache poisoning across branches**: GitHub Actions cache scoped to PR branch cannot pollute `main`, *unless* a workflow pushes PR caches into default-branch keys; isolate PR cache keys.
- **Self-hosted runner persistence**: Shared self-hosted runners leak `/tmp` files, Docker layers, and credentials between jobs unless ephemeral single-use VMs are used.
- **Artifact digest vs `:latest` tag**: Kubernetes `imagePullPolicy: IfNotPresent` with `:latest` serves stale cached images on node A while node B pulls new code; always deploy immutable `@sha256:...`.
- **Skipped status checks on path filters**: Docs-only path filters skip required CI checks, blocking merge indefinitely when branch protection marks them required.
- **Environment variable precedence in CI**: Empty secret `${{ secrets.FOO }}` passes `""` instead of failing fast unless explicitly asserted before deploy.

## Personas
- **Untrusted Fork Contributor**: Opens a PR altering test scripts to dump `process.env` to an external webhook.
- **30-Second Double-Merge**: Two engineers merge PRs to `main` back-to-back during a hotfix.
- **Corrupt Canary Release**: Passes all unit tests in CI, then panics on 10% of production requests due to missing prod config.
- **Registry-Down Rollback**: Needs to revert prod within 3 minutes while Docker Hub / npm is experiencing an outage.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
