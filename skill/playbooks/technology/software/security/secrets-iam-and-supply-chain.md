---
id: technology/software/security/secrets-iam-and-supply-chain
pillar: technology
subdomain: software
tags: [secrets, iam, supply-chain, sbom, least-privilege]
file_types: [".env*", "*.tf", "*.hcl", "*.yaml", "*.yml", "package-lock.json", "pnpm-lock.yaml", "poetry.lock", "Cargo.lock", "go.sum"]
---
# Domain Playbook: Secrets, IAM & Supply Chain

*Covers: Secret storage and rotation, cloud IAM least privilege, OIDC workload identity, dependency lockfiles, SBOMs, and CI/CD supply-chain trust.*

## Map
- **Secret lifecycle**: Generate in KMS/Vault/SSM -> inject at runtime (never baked in image/repo) -> audit access -> automated rotation (`<= 90d`) -> emergency revocation.
- **IAM & workload identity**: Short-lived OIDC federation (GitHub Actions -> AWS/GCP) replacing static long-lived IAM keys; scoped resource ARNs and conditions.
- **Dependency & build graph**: Committed lockfiles (`package-lock.json`, `poetry.lock`, `go.sum`), pinned base image digests (`@sha256`), and pinned CI actions.
- **Repo & branch governance**: Signed commits/tags, branch protection, required reviewers (`CODEOWNERS`), and pre-commit/CI secret scanning.
- **Egress & blast radius**: Network policies limiting which services can reach third-party APIs or package registries during runtime/build.

## Simulate
- **Compromised secret blast-radius trace**: Assume a developer laptop `.env` or CI token leaks; check what static keys exist, whether production DB/KMS is reachable from outside VPC, and measure exact time to rotate without downtime (dual-key overlap support).
- **IAM wildcard & privilege-escalation audit**: Scan IAM policies for `Action: "*"`, `Resource: "*"`, `iam:PassRole` without resource bounds, or `sts:AssumeRole` missing `ExternalId`/OIDC `sub` branch restriction (`repo:org/repo:ref:refs/heads/main`).
- **Dependency confusion & typo-squat check**: Verify private internal package names (`@acme/core`) use scoped registries (`.npmrc` / Artifact Registry) so a public package of the same name with version `99.9.9` cannot hijack builds.
- **Lockfile & install-script audit**: Inspect `npm ci --ignore-scripts` feasibility, verify lockfile integrity hashes match registry, and check high/critical CVEs (`npm audit` / Trivy / Grype) with exploitability triage.
- **Git history & container layer scan**: Run secret scanner across full git commit history and `docker history` layers (catching secrets added in commit N and "deleted" in commit N+1, or `ENV`/`ARG` baked into Docker build layers).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Secret committed then "deleted" in next commit | `git log -p` or public clone inspected | Credential remains permanently in git history and reflogs |
| Long-lived static cloud IAM keys in CI | CI runner compromised by dependency script | Attacker gains persistent unexpiring cloud admin access |
| `Action: "s3:*"` on `Resource: "*"` | App only needs read on 1 bucket prefix | Compromise of single web pod exposes all buckets/snapshots |
| Unscoped OIDC trust (`repo:org/*:*`) | Any PR branch or fork in org triggers workflow | Untrusted branch mints production cloud credentials |
| `ARG SECRET_KEY` in `Dockerfile` | `docker inspect` / `docker history` run on image | Secret baked plaintext into immutable image metadata |
| Missing lockfile or `npm install` in CI | Transitive dependency publishes malicious minor | Compromised upstream package executes `postinstall` in CI/prod |
| Shared single DB/API credential across all services | Need to revoke leaked key in Service C | Forces emergency coordinated restart of 20 unrelated services |

## Edge Cases
- **Secret rotation without dual-active window**: Rotating a DB password or JWT signing key in-place without supporting `[current, previous]` keys causes an immediate outage for running pods.
- **Client-side bundle env-var leak**: Prefixing backend secrets with `NEXT_PUBLIC_` or `VITE_` embeds them directly into public browser JS bundles.
- **Dependency `postinstall` scripts on developer laptops**: Running `npm install` on an unvetted PR executes arbitrary local code with the developer's `~/.ssh` and cloud CLI credentials.
- **Transitive action pinning bypass**: Pinning `actions/checkout` by SHA while invoking a composite action that internally pulls `@main` still exposes mutable supply-chain risk.
- **Over-broad KMS decrypt permissions**: Granting `kms:Decrypt` on `*` lets an attacker decrypt backups/secrets from unrelated environments even if S3 IAM initially restricts them.

## Personas
- **Git-History Scraper**: Scans every historical commit and container layer for leaked `ghp_*`, `AKIA*`, `sk-*`, or private key headers.
- **Malicious `postinstall` Package**: Runs `env` and reads `~/.aws/credentials` during `npm install` in CI.
- **OIDC Branch-Spoofing PR**: Opens a feature branch attempting to assume the production AWS/GCP deployment role.
- **Emergency Rotation Responder**: Must revoke and rotate a leaked signing key in `< 10 minutes` without dropping active user sessions.

## Line-Level & Implementation Checks
- **No wildcard IAM or unscoped OIDC**: Check Terraform/IAM JSON policies for `"Action": "*"` or `"Resource": "*"`, and verify `aws_iam_role` OIDC `sub` conditions restrict to exact `repo:org/repo:ref:refs/heads/main`.
- **No `ARG`/`ENV` secrets or `NEXT_PUBLIC_` leaks**: Inspect `Dockerfile` for `ARG`/`ENV` containing `KEY`/`SECRET`/`TOKEN`, and check frontend env prefixes (`NEXT_PUBLIC_`, `VITE_`) never reference backend secrets.
- **Lockfile integrity & scoped registries**: Verify `.npmrc` / `pip.conf` scopes internal `@org/` packages to private registries, and CI installs use `--frozen-lockfile` / `--require-hashes`.
- **`.gitignore` & secret-pattern hygiene**: Confirm `.env*` (except `.env.example` with dummy values) is gitignored and zero high-entropy tokens (`ghp_`, `AKIA`, `sk-`, `-----BEGIN`) appear in source.

## Verification Commands
- `gitleaks detect --source . -v` — scans repository and git history for leaked tokens, keys, and credentials.
- `trivy fs --scanners vuln,secret,misconfig .` — audits lockfiles for CVEs, secrets, and Terraform/IaC misconfigurations.
- `terraform validate` / `npm audit --audit-level=high` — validates IaC syntax and high/critical dependency vulnerabilities.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **AWS IAM S3 Wildcard Principal Leak**: Never configure S3 bucket policies with wildcard principals (`"Principal": "*"`) unless accompanied by explicit condition statements restricting access to authorized accounts.
- **Container Registry Pull Credential Exposure**: Store private container registry pull credentials in encrypted cluster secret vaults or dedicated image pull secrets rather than baking docker authentication files into container images.
- **Container Running as Root UID 0 Amplifies Breakout Risk**: Running application containers as the default `root` user (`UID 0`) without `USER nonroot` or `runAsNonRoot: true` gives any container-escape or RCE exploit root-level capabilities on the container filesystem. Set an explicit non-root `USER` in the Dockerfile and enforce `runAsNonRoot: true` in Kubernetes.
- **Passing Secrets via Dockerfile ARG Leaks Credentials in Image History**: Passing private registry tokens or API keys via `docker build --build-arg` embeds them in plain text inside `docker history` and image layer metadata. Use BuildKit secret mounts (`RUN --mount=type=secret,...`) instead.
- **Privileged Workflow Consuming Untrusted PR Artifacts Executes Arbitrary Code**: Downloading build artifacts uploaded by a `pull_request` workflow into a privileged `workflow_run` job and executing scripts or binaries from them gives fork PRs access to repository secrets. Treat downloaded PR artifacts as untrusted data and never execute them in privileged workflows.
- **Removing a Committed Secret in a Follow-Up Commit Without Rotating It**: Deleting an accidentally committed API key in a new `git commit` leaves the key permanently readable in Git history and public repository mirrors. Immediately revoke and rotate the exposed credential first, then scrub history if needed.
- **Pin Third-Party GitHub Actions to Full Commit SHAs**: Pin third-party GitHub Actions to immutable 40-character commit SHAs rather than mutable branch or version tags, because tag-rewriting compromises on upstream repositories silently execute attacker code inside CI runners with secret access.
- **Cloud OIDC Trust Policy Missing Repository and Branch Sub-Claim Filter**: Configuring an AWS/GCP OIDC trust policy that only checks `aud` or organization without constraining the `sub` claim to exact `repo:org/name:ref:refs/heads/main` allows any branch or fork workflow to assume production roles. Pin `sub` to the exact repo and protected branch.
- **GitHub Actions pull_request_target Executing Untrusted Fork Code**: Checking out `github.event.pull_request.head.sha` inside a `pull_request_target` workflow executes untrusted fork code with repository secrets and write tokens. Keep `pull_request_target` workflows strictly isolated from PR head code execution.
- **Workflow Unpinned Action SHA**: Pin all workflow third-party action references to immutable full-length commit SHAs instead of floating mutable version tags to prevent supply-chain code injection.
- **GitHub Actions Mutable Tag Reference Enables Supply-Chain Compromise**: Referencing third-party GitHub Actions by mutable branch or version tag (`@v3` or `@main`) allows an upstream tag force-push to execute malicious code in your CI pipeline. Pin third-party actions to full 40-character commit SHAs.
- **Hardcoded API Secrets Client Binary**: Never embed master API keys or database connection strings directly inside client application binaries, as binary reverse engineering and decompilation expose plaintext credentials immediately.
