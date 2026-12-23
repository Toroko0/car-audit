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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Unsigned Build Artifacts**: Cryptographically sign container images and build artifacts in CI, and enforce signature verification at deployment time.
- **Leaked Secrets in CI Cache**: Ensure that sensitive files generated during tests (like temporary keystores or `.env` files) are explicitly excluded from CI/CD caching mechanisms.
- **CI Cache Poisoning**: Include the hash of dependency lockfiles (e.g., package-lock.json) in the CI cache key to prevent restoring incompatible packages across branches.
- **Dropped Connections on Termination**: Configure load balancers with connection draining (deregistration delay) before terminating old container instances.
- **Concurrent DB Migrations**: Wrap automated database migrations in a distributed lock or use deployment queues to ensure only one migration runs against the database at a time.
- **Inefficient Docker Layer Caching**: Order Dockerfile instructions from least-frequently changed (dependencies) to most-frequently changed (source code) to maximize layer caching.
- **Flaky E2E Blocking Deploys**: Isolate flaky or non-deterministic end-to-end tests into a separate non-blocking pipeline to prevent continuous deployment gridlock.
- **Broad OIDC Trust Policy**: Strictly scope Cloud OIDC trust relationships for CI/CD providers to specific repositories and branch refs (e.g., `repo:my-org/my-repo:ref:refs/heads/main`).
- **Concurrent Deployment Race**: Enforce pipeline concurrency limits or deployment locks to prevent two simultaneous PR merges from deploying in overlapping, destructive orders.
- **Non-Backward Compatible Schema**: Separate schema additions from code deployments and defer column drops to subsequent releases to enable safe rollbacks.
- **CI Script Injection**: Never directly interpolate untrusted context variables (like GitHub PR titles or branch names) into inline bash scripts in CI/CD pipelines.
- **CI/CD Log Secret Leak**: Mask sensitive environment variables in CI/CD pipeline outputs and avoid printing raw configuration objects.
- Execute a clean step (e.g., `make clean`, `npm run clean`) before building in shared CI runners to prevent stale compilation artifacts from leaking into new builds.
- Require manual approval for CI workflows originating from public forks to prevent malicious code execution in privileged environments.
- Separate destructive database schema changes into backward-compatible multi-phase expansions and contractions during rolling deployments to prevent zero-downtime service outages.
- Configure automated error rate and latency regression thresholds during canary deployment promotion stages to trigger automatic rollbacks without manual intervention.
- Configure automated error rate regression alarms to trigger automatic canary rollbacks.
- Use multi-phase expand-contract migrations for zero-downtime database schema deployments.
- Triggering production deployment jobs on every merge to `main` without a `concurrency` group allows a slower earlier build to finish after a newer build, silently rolling production backward. Configure a per-environment `concurrency` group without canceling in-progress deploys.
- Require manual workflow approval for pull requests originating from forks to prevent secret exfiltration.
- Split breaking schema or API changes into expand-and-contract phases (add new column/endpoint, deploy dual-writing code, backfill, then drop old column in a later release) rather than applying destructive migrations in the same deploy, because rolling updates run old and new code simultaneously.
- Checking out `.sh` files on Windows with `core.autocrlf=true` embeds `\r` in the shebang (`#!/bin/sh\r`), causing Linux containers to fail with `no such file or directory`. Enforce `*.sh text eol=lf` in `.gitattributes`.
- Running `git push --force` after rebasing a shared feature branch silently overwrites commits pushed by teammates since your last fetch. Always use `git push --force-with-lease` so Git aborts if the remote ref moved.
- Running `git merge-base` or `git diff origin/main...HEAD` in CI when `actions/checkout` uses the default `fetch-depth: 1` fails with missing object or no-merge-base errors. Set `fetch-depth: 0` (or fetch the base branch explicitly) in checkout.
- Cloning a repository with Git submodules without `--recurse-submodules` or `submodules: recursive` checks out only the gitlink SHA as an empty directory, causing builds to fail with missing files. Enable `submodules: recursive` in CI checkout.
- Avoid checking out untrusted pull request code under the `pull_request_target` event trigger, as it grants workflow access to repository secrets and write tokens.
- Unbounded pipeline job timeouts permit hung deployments to block runner queues; configure explicit maximum execution deadlines.
- Using pull_request_target triggers in GitHub Actions workflows while checking out unverified fork code exposes repository secrets. Checkout base repository code or run untrusted PR code in isolated environments.
- Setting `Type=forking` in a systemd service unit for a foreground process that never daemonizes causes systemd to wait until `TimeoutStartSec` expires and kill the healthy process repeatedly. Use `Type=simple` or `Type=exec` for foreground services.
- Running automated changelog or semantic-release tools inside a shallow git checkout without full tag history hides prior release tags and resets computed version numbers or duplicates notes. Fetch full history and tags explicitly in release jobs before computing the next version.
- Passing packaged release artifacts between build and deploy stages without verifying cryptographic checksums hides truncated transfers and supply-chain swaps. Verify SHA-256 hashes before promotion.
- Referencing third-party automation actions by mutable major tags allows upstream force-pushes to alter privileged build steps without a pull request diff. Pin third-party workflow actions to full commit SHAs and automate updates with reviewed dependency bots.
- When CI workflows reference external steps by floating branch names or major tags, silent upstream updates break pipelines or weaken supply-chain integrity; pin external steps to immutable commit SHAs or version digests.
- Letting rapid consecutive pushes run full overlapping CI jobs on the same pull request wastes runner minutes and allows older checks to overwrite newer deployment status; enable concurrency groups with cancel-in-progress on PR branches.
- Running deploy steps with shell trace flags such as set -x expands secret variables straight into CI output logs where masking can miss transformed strings. Disable verbose tracing around credential-handling commands.
- Pin third-party CI workflow actions and build plugins to immutable full commit SHAs rather than mutable major-version tags like v3. Mutable tags can be force-pushed upstream, introducing unreviewed code directly into deployment pipelines with repository secrets.
- Dropping or renaming a database column in the exact same release as the application code using it prevents safe instant rollback if bugs force reverting to the previous container image. Apply expand-and-contract schema phases keeping old columns readable across at least one full release cycle.

- Reference third-party workflow actions by immutable 40-character commit SHA (with the human tag in a comment) and set default `permissions: { contents: read }`, elevating write scopes only on jobs that require them.
