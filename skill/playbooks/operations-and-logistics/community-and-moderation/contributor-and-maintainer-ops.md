---
id: operations-and-logistics/community-and-moderation/contributor-and-maintainer-ops
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [open-source, maintainers, contributors, triage, governance]
file_types: ["CONTRIBUTING.md", "CODEOWNERS", "SECURITY.md", "*.yml", "*.yaml"]
---
# Domain Playbook: Contributor and Maintainer Ops

*Covers: Open-source contribution pipelines, PR/issue triage SLAs, CLA/DCO compliance, AI-slop PR filtering, and maintainer succession.*

## Map
- **Contribution Path & Scope Gate:** Verify `CONTRIBUTING.md` clearly states what contributions are welcome (e.g., open an issue before large refactors!) and provides reproducible local setup/test commands.
- **Triage & Response SLA:** Check realistic maintainer review targets (e.g., `72h` initial triage, `7–14d` PR review) and stale-PR/issue closure policies that communicate respectfully.
- **Automated Pre-Checks & CI Safety:** Confirm forks do *not* auto-run untrusted PR code against repo secrets (`pull_request` vs. `pull_request_target` security!) and CI gives fast formatting/lint feedback before human review.
- **Maintainer Bus Factor & Ownership:** Map `CODEOWNERS` and release/npm/PyPI publish keys so no single maintainer holds sole merge or package-release authority.
- **Recognition & Governance Ladder:** Document how repeat contributors graduate to triager/reviewer/co-maintainer, and how dormant maintainers gracefully transition to emeritus.

## Simulate
- **Reviewer Capacity vs. PR Arrival Math:** Compute `Weekly Review Capacity = Sum(Maintainer_Hours * 2 PRs/hr)` vs. `Weekly Inbound PRs`. Flag if inbound PRs exceed `1.5x` review capacity (backlog grows infinitely, creating contributor churn and maintainer guilt).
- **Cold-Start Contributor Walkthrough:** Follow `CONTRIBUTING.md` on a clean container/OS: verify test suite runs in `< 10 minutes`, mock secrets aren't required for unit tests, and error messages point to exact fix commands.
- **AI-Slop & Drive-By PR Flood Test:** Simulate 15 low-effort, LLM-generated PRs touching typos/docs or inventing fake test assertions: verify issue-first policy, required PR checklist ("how tested + repro"), and 1-click polite close macros save maintainer hours.
- **Bus-Factor-1 Disappearance Drill:** Assume the lead maintainer vanishes for 60 days: check whether a co-maintainer holds GitHub org admin, package registry (npm/PyPI/crates) publish rights, domain/docs access, and release runbook.
- **Malicious Fork PR Security Audit:** Trace a first-time fork PR modifying `.github/workflows/`: verify CI blocks secret exposure (`GITHUB_TOKEN` read-only on untrusted PRs) and requires maintainer approval before workflow execution.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "All PRs welcome!" with zero scope guide | Contributor spends 20 hrs building unaligned feature | Maintainer rejects PR on arrival; contributor feels burned and leaves forever |
| Bus factor = 1 on publish keys | Only founder has npm/PyPI 2FA and domain login | Founder burns out or goes offline; critical security patch cannot ship |
| Silent 6-month PR graveyard | Valid community PRs sit with zero comment for months | Contributors stop submitting; project gets forked or labeled dead |
| Unsafe `pull_request_target` CI | Fork PR checks out untrusted code with repo secrets | Attacker exfiltrates deploy keys via a single 1-line PR |
| Broken local dev onboarding | Tests require undocumented internal DB or paid API key | First-time contributors bounce within 15 minutes before writing 1 line |
| Maintainer guilt-driven burnout | Maintainers feel obligated to fix/rewrite every bad PR | Core team spends 100% time babysitting drive-by PRs instead of roadmap |
| Undocumented release magic | Releases depend on one dev's local shell script and `.env` | Subtle build diffs, missing changelog, or broken artifacts ship to users |

## Edge Cases
- **Drive-by "good first issue" hoarding:** Five people comment "I'll take this!" on an easy issue, none submit a PR, blocking genuine contributors for weeks.
- **Legal/license & CLA snag:** Corporate contributor submits 2,000-line patch without employer IP clearance or DCO sign-off, discovered after merge.
- **Backwards-compatibility ambush:** Well-meaning PR cleans up public API names, subtly breaking downstream plugins with no deprecation cycle.
- **Security vulnerability dropped as public PR/Issue:** User opens a public GitHub issue posting a live RCE exploit instead of using `SECURITY.md` private reporting.
- **Dormant maintainer account compromise:** Inactive emeritus maintainer still holds merge access; phished account pushes backdoor commit.

## Personas
- **First-Time Open-Source Contributor:** Wants a clear `good first issue`, working local tests, and timely feedback without snark.
- **Overloaded Solo Maintainer (5 hrs/week):** Needs automated pre-checks, strict issue-before-PR gates, and polite scope-rejection templates.
- **Malicious / Opportunistic Fork Submitter:** Probes CI workflows for leaked secrets or submits disguised backdoor dependencies.
- **Enterprise Adopter Contributor:** Needs clear Apache/MIT/CLA terms, predictable release cadence, and CVE disclosure channel (`SECURITY.md`).
- **Incoming Co-Maintainer:** Steps in to share release duty; tests automated CI release pipelines, `CODEOWNERS`, and emeritus offboarding hygiene.

## Line-Level & Implementation Checks
- **Untrusted Fork CI Safety:** Inspect `.github/workflows/*.yml` to verify fork PRs do *not* run `pull_request_target` with `actions/checkout` on PR head ref and secret access.
- **CODEOWNERS Bus Factor >= 2:** Check every critical path in `CODEOWNERS` has `>= 2` active maintainers or a team handle (no single-person SPOF).
- **Reproducible Local Test Command:** Verify `CONTRIBUTING.md` lists exact local setup/test commands that succeed without paid API keys or internal-only secrets.
- **PR Scope & Test Checklist:** Confirm `.github/pull_request_template.md` requires a linked issue/RFC for `> 200 LOC` changes and a "How Tested" verification step.
- **Private Security Disclosure:** Check `SECURITY.md` for a non-public vulnerability reporting address/advisory link and explicit acknowledgment SLA (e.g., `<= 72h`).
- **CI OIDC Trusted Publishing:** Verify package release workflows use OIDC/trusted publishing rather than a single maintainer's personal npm/PyPI token.

## Verification Commands
```bash
# Detect dangerous pull_request_target triggers in GitHub Actions workflows
rg -n "pull_request_target" .github/workflows/ 2>/dev/null || true

# Check CODEOWNERS for single-owner paths (bus factor = 1)
awk '!/^#/ && NF>0 && NF<3 {print NR ": single owner -> " $0}' CODEOWNERS
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require an approved issue or RFC before accepting large PRs (`> 200 LOC` or new dependencies), and automate lint/test pre-checks on forks with strict read-only `GITHUB_TOKEN`.
- Eliminate bus-factor-1 release bottlenecks by running package publishing strictly via CI OIDC/trusted publishing with `>= 2` active maintainers holding org recovery access.
- **Open-Source Maintainer Triage Without Rotation Causes PR Backlog**: Assigning all incoming issue and PR triage to a single lead maintainer without a weekly rotation or labeled triage-SLA policy leads to silent stale backlogs and contributor drop-off. Rotate triage duty weekly and automate stale-triage reminders.
- **Good First Issue Lacking Local Reproduction Commands**: When a repository labels tasks as good first issue without linking the exact file path, test command, and expected behavior, newcomers abandon PRs during setup; require a scoped checklist on every starter issue.
- **Good First Issues Blocked by Broken Local Dev Setup**: Tagging tickets as good-first-issue when local build or test setup requires undocumented tribal knowledge causes first-time contributors to abandon PRs. Maintain a CI-tested devcontainer or single-command setup script before inviting new contributors.
- **Single-Maintainer Bus Factor in Open Source Ops**: Concentrating release publishing, security triage, and merge permissions in a single maintainer creates a bus-factor-of-one bottleneck and burnout risk. Document release runbooks and rotate triage duties across at least two co-maintainers.
- **Good-First-Issue Labels Left Unmaintained Attract Duplicate PRs**: Tagging vague or already-resolved issues as `good first issue` without reproduction steps or an assignment policy causes multiple newcomers to open conflicting PRs. Require clear acceptance criteria and auto-unlabel stale starter issues.
- **Open Source Maintainer Burnout From Unbounded Support Questions**: Allowing general usage and troubleshooting questions inside repository issue trackers buries real bug reports and drains maintainer review bandwidth. Route how-to questions to a dedicated discussions forum, enforce structured bug templates, and auto-close stale unconfirmed threads on a predictable cadence.
- **Single-Maintainer Release Credentials Create Bus-Factor Lockout**: Storing package-registry publishing tokens or domain registrar access under a single maintainer's personal account blocks security patches if that person is unavailable. Use organization-owned registry teams and OIDC trusted publishers.
- **Contributor PR Templates Missing Scope and Reproduction Checks**: Accepting pull requests without a concise template asking for the problem solved, test evidence, and breaking-change notes slows review cycles and invites sprawling unrequested refactors. Add a short checkbox PR template and link a clear contributing guide from repository READMEs.
- **Repository Lacking Private Security Reporting Channel Forces Public CVE Issues**: Omitting a `SECURITY.md` file and GitHub Private Vulnerability Reporting leaves researchers with no private channel, forcing them to post zero-day exploits in public GitHub Issues. Enable private vulnerability reporting and document it in `SECURITY.md`.
- Leaving repository publish keys, domain ownership, and merge permissions concentrated on one founder creates silent abandonment risk whenever that maintainer steps back. Promote trusted co-maintainers early with documented release runbooks and backup npm or PyPI publishing roles.

