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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Store P1 disaster-recovery runbooks in an out-of-band offline/secondary mirror so a primary SSO or workspace outage cannot lock responders out of recovery steps.
- Every postmortem action item must either update an existing runbook with a `last_verified` timestamp or explicitly record why no doc change was needed.
- **Handover Documents Written Without Live Verification Walkthrough**: Accepting written handover docs without having the incoming owner execute the core operational runbook end to end hides undocumented credentials, expired tokens, and stale links until the outgoing owner is unreachable. Require a shadow run by the successor before finalizing transition sign-off.
- **Handover Checklists Omitting Third-Party Vendor Portal Access**: Transferring primary code repositories and internal dashboards during offboarding while overlooking billing portals, DNS registrars, or app-store consoles leaves teams locked out during critical renewals. Maintain a complete external-account inventory tied to team alias emails rather than personal logins.
- **Role Handover Without Live Shadowing Shift**: When an operational handover relies solely on written runbooks without at least one live shadowing shift, undocumented tribal exceptions cause first-week outages; require one observed shadow execution before sign-off.
- **Knowledge Base Runbooks Lacking Review Expiration Dates**: When internal runbooks omit a last-verified date and owning team, operators cannot distinguish current instructions from obsolete steps during incidents; stamp every SOP with an owner and 6-month review date.
- **Internal Wiki Pages Missing Owner and Review Expiration Date**: Publishing operational SOPs without a named maintainer or periodic review timestamp turns internal wikis into conflicting archives where readers cannot tell current policy from obsolete drafts. Require an owner, last-verified date, and automatic archival reminder on every procedure page.
- Transferring departing employee documentation without rotating shared service passwords and API tokens leaves lingering access across legacy accounts; pair every handover checklist with a credential rotation sign-off.
- Store operational passwords, API keys, and recovery codes strictly inside a shared team password manager and reference only item titles inside handover wiki docs. Plaintext wiki secrets survive long after staff rotations.
- When shared SOPs link to files stored in one employee's private drive, offboarding immediately breaks critical references; move all linked artifacts into team-owned shared drives with group permissions.
- Transferring documents during staff offboarding without auditing personal tokens, cron jobs, and alert ownership breaks automated workflows weeks later. Move recurring integrations to team-owned service accounts before deactivation.
- Deferring runbook updates until a team member gives two weeks notice compresses years of undocumented edge cases into hurried summaries that leave successors stranded. Maintain living runbooks continuously as part of task closure and rotate secondary owners quarterly.
- Pair written handover docs with at least one reverse-shadowing session where the incoming owner runs the workflow live while the outgoing owner observes. Static runbooks routinely omit undocumented exceptions learned through repetition.
- When offboarding transfers start on the last working day, departing staff rush past edge cases and unshared logins; begin structured handover checklists ten business days early with a dry-run shadowing session.
- Hosting internal wiki guides with no visible owner or freshness stamp tricks readers into executing deprecated procedures. Stamp every canonical doc with a verified date and archive stale pages proactively.
- Explaining multi-screen dashboard settings using prose alone leaves new hires guessing which icon or toggle matches the written label after minor UI updates. Pair concise step lists with annotated UI screenshots stored alongside editable source files for rapid refreshes.
- Purging obsolete wiki pages outright breaks hyperlinks embedded across postmortems, onboarding checklists, and alert payloads. Move retired docs to an archive banner linking directly to the current replacement.
- When teams draft updated SOPs in new pages without redirecting or archiving old versions, search returns contradictory instructions; mark retired pages deprecated at line one with a direct link to the canonical guide.
- Publishing internal runbooks and handover guides without owner metadata or review timestamps makes it impossible for incoming staff to tell current procedures from obsolete drafts. Display an owner name and last-verified date prominently with periodic staleness alerts.
- Titling help articles strictly with internal code names hides them from users searching natural everyday keywords. Add alternate keywords and plain-language aliases inside article metadata and headings.
- When internal runbooks omit an active owner and review date, outdated steps persist until an incident hits; assign one team owner and trigger automated staleness reminders every 180 days.
- Keeping former staff listed as wiki page owners sends automated staleness reminders to deactivated accounts so critical guides decay quietly. Reassign doc ownership to active team roles during offboarding.
- Title internal runbooks and help docs using everyday terms employees actually search—not strictly internal product codenames. Jargon-heavy titles hide working answers and drive redundant chat pings.
- Publishing operational runbooks and wiki guides without an owner and scheduled review date fills internal search with obsolete steps that mislead new staff; stamp every article with a last-verified date and expire unreviewed pages annually.

- Pasting large diagnostic logs or screenshots directly into shift handover tickets silently hits platform character or attachment caps and drops trailing error context. Store bulky artifacts in a durable ticket-linked repository and include only the summary, root timestamp, and direct artifact identifier in the handover note.
- When an operations team migrates monitoring or deployment tooling, retiring old dashboards before rewriting linked runbooks leaves on-call responders following dead instructions during an incident. Update and dry-run critical rollback guides before decommissioning the legacy tool.
- When handover templates inherit restrictive folder permissions from a departing manager's private workspace, incoming owners can read checklists but cannot update runbooks or fix broken links. Place handover hubs in role-based shared spaces with automated group ownership and verify edit access before departure.
- Embedding multi-gigabyte video walkthroughs directly inside internal documentation pages blows past automated export size caps and silently skips critical runbooks during backup runs. Host raw media externally and keep only concise transcripts and diagrams inside operational articles.
