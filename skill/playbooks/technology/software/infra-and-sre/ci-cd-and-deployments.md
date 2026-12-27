---
id: technology/software/infra-and-sre/ci-cd-and-deployments
pillar: technology
subdomain: software
tags: [cicd, deployments, rollback, github-actions, canary]
file_types: [".github/workflows/*.yml", ".github/workflows/*.yaml", ".gitlab-ci.yml", "Jenkinsfile", "*.tf", "*.hcl", "*.sh"]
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

## Line-Level & Implementation Checks
- **SHA-pinned Actions & frozen lockfiles**: Verify every `uses:` step pins a 40-char commit SHA (not `@main` or `@v4`) and install steps use `npm ci` / `pnpm install --frozen-lockfile` / `pip install --require-hashes`.
- **Workflow `permissions:` & PR trigger safety**: Check workflows declare minimal `permissions:` (e.g., `contents: read`) and never use `pull_request_target` with `actions/checkout` on `github.event.pull_request.head.sha`.
- **Prod `concurrency` & no auto-cancel**: Confirm production deploy jobs set `concurrency: { group: prod-deploy, cancel-in-progress: false }` so migrations/applies are never killed mid-flight.
- **Unquoted expression injection**: Check `run:` blocks never interpolate `${{ github.event.pull_request.title }}` or branch names directly into shell strings; pass via `env:` instead.

## Verification Commands
- `actionlint` — validates GitHub Actions workflow syntax, expression types, and shell script quoting.
- `terraform validate` / `tflint` — checks Terraform/HCL syntax, deprecated attributes, and provider constraints.
- `shellcheck scripts/*.sh` — catches unquoted variables and missing `set -euo pipefail` in deploy scripts.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Running `git push --force` after rebasing a shared feature branch silently overwrites commits pushed by teammates since your last fetch. Always use `git push --force-with-lease` so Git aborts if the remote ref moved.
- Checking out `.sh` files on Windows with `core.autocrlf=true` embeds `\r` in the shebang (`#!/bin/sh\r`), causing Linux containers to fail with `no such file or directory`. Enforce `*.sh text eol=lf` in `.gitattributes`.
- **Leaked Secrets in CI Cache**: Ensure that sensitive files generated during tests (like temporary keystores or `.env` files) are explicitly excluded from CI/CD caching mechanisms.
- Setting `Type=forking` in a systemd service unit for a foreground process that never daemonizes causes systemd to wait until `TimeoutStartSec` expires and kill the healthy process repeatedly. Use `Type=simple` or `Type=exec` for foreground services.
- Cloning a repository with Git submodules without `--recurse-submodules` or `submodules: recursive` checks out only the gitlink SHA as an empty directory, causing builds to fail with missing files. Enable `submodules: recursive` in CI checkout.
- Triggering production deployment jobs on every merge to `main` without a `concurrency` group allows a slower earlier build to finish after a newer build, silently rolling production backward. Configure a per-environment `concurrency` group without canceling in-progress deploys.
- Execute a clean step (e.g., `make clean`, `npm run clean`) before building in shared CI runners to prevent stale compilation artifacts from leaking into new builds.
- Running `git merge-base` or `git diff origin/main...HEAD` in CI when `actions/checkout` uses the default `fetch-depth: 1` fails with missing object or no-merge-base errors. Set `fetch-depth: 0` (or fetch the base branch explicitly) in checkout.
- Require manual workflow approval for pull requests originating from forks to prevent secret exfiltration.
