---
id: technology/software/security/secrets-iam-and-supply-chain
pillar: technology
subdomain: software
tags: [secrets, iam, supply-chain, sbom, least-privilege]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Staging and inbox files bypass the scrub gate**: Trigger: a candidate/inbox file records source context with a real client, project, or app name; Failure: the identifier is committed and persists in git history because scrub gates inspect only PR drafts; Fix: record neutral domain classes and extend the scrub gate to all committed staging files.
