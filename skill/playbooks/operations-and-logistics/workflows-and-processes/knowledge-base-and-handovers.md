---
id: operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [knowledge-base, runbooks, handover, documentation, continuity]
---
# Domain Playbook: Knowledge Base and Handovers

*Covers: Operational runbooks, internal wikis, employee/contractor offboarding, shift handovers, and mid-flight replacement readiness.*

## Map
- **Single Source of Truth (SSOT) & Ownership:** Verify every operational doc has one canonical location, a named Role owner (not "Engineering"), and a `last_verified` date + review cadence.
- **Decision-Path Structure:** Check whether docs are organized by *operator trigger/task* ("When webhook X fails") rather than org-chart history or author drafting sequence.
- **Access & Credential Separation:** Confirm runbooks point to a secret manager/vault path rather than pasting plaintext tokens, shared passwords, or personal bookmarks.
- **Handover Packet Completeness:** Verify role transitions capture active inflight work, recurring calendar/cron obligations, external vendor contacts, and undocumented workarounds ("gotchas").
- **Stale-Doc Archival Rule:** Check that deprecated pages are explicitly marked `DEPRECATED -> link to new doc` or archived rather than co-existing in search results.

## Simulate
- **Mid-Flight Replacement Test:** Pick a complex recurring process or active project, assume the primary owner vanishes for 14 days today, and trace whether a peer can execute the next 3 steps using *only* the knowledge base and handover log.
- **2-Minute Skim & Search Test:** Search the KB using 3 natural symptoms a stressed operator would type (e.g., "refund stuck", "deploy locked", "billing alert"). Verify the canonical runbook ranks #1 and its first 10 lines state scope, prerequisites, and exact next action.
- **Link & Permission Rot Audit:** Test 10 internal links and tool steps in a critical runbook using a *standard operator* account (not an admin's account); flag any 404s, dead Slack channels, or hidden permission gates.
- **Shift-Change Log Completeness:** Simulate a 3-timezone support/ops handover (`APAC -> EMEA -> AMER`): verify open incidents state `Current State`, `What Was Tried`, `Next Owner Action`, and `Blockers` in <= 5 lines per item.
- **Freshness Math:** Calculate `Stale Ratio = Docs unverified > 180 days / Total Active Runbooks`. Flag if `Stale Ratio > 25%` or if incident postmortems never link updates back to the runbook.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Triplicate wiki pages | 3 docs titled "Deploy Guide", "New Deploy", "Deploy v2" | Operators follow outdated commands and break production |
| Exit-day 1-hour handover | Departing owner writes a hasty bullet list on final Friday | Critical monthly jobs, vendor logins, and edge-case fixes are lost |
| Admin-blind prerequisites | Doc skips "request VPN/IAM group X" because author already had it | Replacement operator burns 4 hours blocked on access approvals during outage |
| Write-only graveyard | Wiki captures notes nobody updates after tool changes | Team loses trust in all docs and reverts to interrupting senior staff on Slack |
| Plaintext secrets in wiki | API keys or shared logins pasted into Notion/Confluence | Security exposure plus broken auth when rotated without updating docs |
| Context-free shift notes | Handover says "Investigating #412, still broken" | Next shift repeats the same 45 minutes of diagnostics from scratch |
| Unowned shared docs | Owner field says "Ops Team" | Nobody feels accountable for quarterly verification; doc silently rots |

## Edge Cases
- **Contractor/agency lock-in:** External agency built and documented workflows in their own workspace; access vanishes when contract ends.
- **Search poisoning by old RFCs:** Proposed-but-rejected design docs appear above the actual implemented architecture in wiki search.
- **Offline outage dependency:** Incident response runbook is hosted inside the same SSO or cloud cluster that goes down during a P1 outage.
- **Language/jargon barrier:** Internal acronyms and team nicknames make docs unreadable to cross-functional responders or new hires.
- **Silent cron ownership:** Scheduled scripts run under a departing employee's user ID without appearing in any team handover inventory.

## Personas
- **Incident Responder (03:00 UTC):** Under high adrenaline during an outage; needs copy-paste commands, exact dashboard links, and zero narrative fluff.
- **Replacement Operator (Day 1 Coverage):** Takes over an unexpected PTO gap mid-flight; exposes undocumented tribal steps and missing tool permissions.
- **Departing Senior Specialist:** Holds 3 years of edge-case knowledge in their head; tests whether handover prompts extract recurring "gotchas" and secret cron jobs.
- **New Cross-Functional Partner:** Searches by symptom rather than internal project codename; tests discoverability and acronym hygiene.
- **Security & Compliance Reviewer:** Scans KB pages for pasted credentials, customer PII examples, and unmaintained vendor access lists.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Store P1 disaster-recovery runbooks in an out-of-band offline/secondary mirror so a primary SSO or workspace outage cannot lock responders out of recovery steps.
- Every postmortem action item must either update an existing runbook with a `last_verified` timestamp or explicitly record why no doc change was needed.
