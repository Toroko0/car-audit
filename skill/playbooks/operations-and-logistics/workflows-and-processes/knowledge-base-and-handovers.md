---
id: operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [knowledge-base, runbooks, handover, documentation, continuity]
file_types: ["*runbook*", "*handover*", "*playbook*", "*wiki*"]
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

## Line-Level & Implementation Checks
- **Canonical Owner & Freshness Metadata**: Verify every runbook header declares a named Role owner (not generic team name), `last_verified` ISO date (`<= 180 days`), and review cadence.
- **Operator Prerequisites & Least-Privilege**: Check that step 1 lists exact required IAM roles, VPN groups, and standard-operator permissions (zero hidden admin-only steps).
- **Secret Vault References Only**: Scan runbooks for plaintext API keys, tokens, passwords, or customer PII; confirm only vault/secret-manager paths are referenced.
- **Handover Packet Completeness**: Audit offboarding/shift handover docs for active inflight items (`Current State`, `What Was Tried`, `Next Owner Action`, `Blockers`), recurring cron/scheduled jobs, and vendor contacts.
- **Deprecation & Out-of-Band Mirroring**: Confirm superseded docs carry a `DEPRECATED -> <new_link>` banner and P1 disaster-recovery runbooks have an offline/out-of-SSO mirror.
- **Acronym & Link Hygiene**: Verify internal links resolve cleanly and domain-specific acronyms link to a canonical glossary.

## Verification Commands
```bash
# Scan runbooks and handover docs for plaintext secrets, TBD owners, or personal-name dependencies
rg -ni "TODO|TBD|FIXME|password=|api_key=|Bearer |sk-[a-zA-Z0-9]" *runbook* *handover* *playbook* *wiki* *.md 2>/dev/null || true

# Check relative markdown links in KB/runbook files for 404s
python3 -c "import glob, re, os; [print(f, m) for f in glob.glob('*.md') for m in re.findall(r'\]\(([^)#]+)\)', open(f).read()) if '://' not in m and not os.path.exists(os.path.join(os.path.dirname(f) or '.', m))]"
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Every postmortem action item must either update an existing runbook with a `last_verified` timestamp or explicitly record why no doc change was needed.
- Store operational passwords, API keys, and recovery codes strictly inside a shared team password manager and reference only item titles inside handover wiki docs. Plaintext wiki secrets survive long after staff rotations.
- When internal runbooks omit an active owner and review date, outdated steps persist until an incident hits; assign one team owner and trigger automated staleness reminders every 180 days.
- Explaining multi-screen dashboard settings using prose alone leaves new hires guessing which icon or toggle matches the written label after minor UI updates. Pair concise step lists with annotated UI screenshots stored alongside editable source files for rapid refreshes.
- **Role Handover Without Live Shadowing Shift**: When an operational handover relies solely on written runbooks without at least one live shadowing shift, undocumented tribal exceptions cause first-week outages; require one observed shadow execution before sign-off.
