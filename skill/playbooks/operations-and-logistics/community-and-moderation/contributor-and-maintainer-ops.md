---
id: operations-and-logistics/community-and-moderation/contributor-and-maintainer-ops
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [open-source, maintainers, contributors, triage, governance]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require an approved issue or RFC before accepting large PRs (`> 200 LOC` or new dependencies), and automate lint/test pre-checks on forks with strict read-only `GITHUB_TOKEN`.
- Eliminate bus-factor-1 release bottlenecks by running package publishing strictly via CI OIDC/trusted publishing with `>= 2` active maintainers holding org recovery access.
