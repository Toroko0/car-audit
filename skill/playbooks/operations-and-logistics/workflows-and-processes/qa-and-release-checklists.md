---
id: operations-and-logistics/workflows-and-processes/qa-and-release-checklists
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [qa, checklists, release, rollback, verification]
file_types: ["*.yaml", "*.yml", "*.sh", "*checklist*", "*release*", "*qa*"]
---
# Domain Playbook: QA and Release Checklists

*Covers: Pre-release quality gates, operational go/no-go checklists, smoke test protocols, rollback triggers, and post-release sign-off.*

## Map
- **Gate Ownership & Separation:** Confirm the person verifying a release checklist is distinct from the author where blast radius > low, with explicit Go/No-Go sign-off authority.
- **Objective Pass/Fail Predicates:** Audit every checklist item for measurable pass criteria (command output, HTTP status, screenshot, metric threshold) rather than vague verbs like "verify works."
- **Environment & Data Parity:** Verify staging/pre-prod checks cover real auth, permissions, migrations, and realistic data volume—not mocked empty states.
- **Rollback & Abort Triggers:** Check that rollback steps, data-migration reversibility, and explicit abort metrics (error rate, latency, queue lag) are tested *before* ship.
- **Post-Release Bake Window:** Confirm active monitoring duration (`T+15m`, `T+2h`, `T+24h`) and named watcher before declaring release complete.

## Simulate
- **Checklist Execution Timing Math:** Sum realistic time for every manual checklist item plus fix-and-retest buffer (`Total QA Time * 1.4`). Flag if a 4-hour manual regression checklist is squeezed into a 30-minute Friday release window.
- **Forced-Failure Rollback Drill:** Simulate a failed DB migration or broken checkout webhook at `T+10m`: trace exact commands/buttons to revert code AND handle records written during the 10-minute window.
- **Evidence-Per-Line Audit:** Inspect the checklist against a real release candidate; reject any item that can be checked off `[x]` without attaching a link, timestamp, or output artifact.
- **Partial-Release & Feature-Flag Matrix:** Test behavior with flag `ON` for 10% canary, `OFF` for 90%, and toggled mid-session; verify no mixed-version state corrupts user sessions.
- **Sleep-Deprived Operator Check:** Assume the release runs at 02:00 UTC under pressure; verify destructive commands have confirmation guards and step order cannot be accidentally inverted.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Checkbox theater | 50-item list ticked `[x]` in 60 seconds | Critical regression ships because checks were skimmed from memory |
| Vague pass criteria | Item says "Test payments" or "Check mobile" | Tester checks happy path only; edge cases fail in production |
| Staging-only mirage | Staging uses admin key and 10 test rows | Prod fails on RLS permissions, rate limits, or 1M-row query timeout |
| One-way migration trap | Destructive schema drop bundled with app deploy | Rollback of app code crashes against already-altered database schema |
| Unowned Go/No-Go call | 4 teams in release channel, nobody calls stop | Known P2 defect ships because everyone assumes someone else approved |
| Missing post-ship watch | Team signs off at deploy-complete timestamp | Delayed cron, webhook, or billing batch fails unnoticed 3 hours later |
| Stale checklist drift | Checklist references retired endpoints or old UI | Operators ignore warnings ("oh, we always skip step 14"), eroding trust |

## Edge Cases
- **Hotfix bypass cascade:** Emergency patch skips staging QA and introduces a second outage worse than the first.
- **Multi-repo / mobile store skew:** Backend ships breaking field change while 40% of iOS/Android users remain on `vN-1` for 7 days.
- **Timezone/locale mismatch in QA:** All QA accounts use `en-US` and `UTC`; release breaks non-ASCII names, RTL layouts, or comma-decimal currencies.
- **Cached CDN / service worker:** New release passes direct-origin smoke test while real users receive stale cached JS bundle calling deleted endpoints.
- **Silent analytics drop:** Feature works visually, but tracking events stopped firing, blinding revenue and funnel dashboards for days.

## Personas
- **Rushed Release Manager:** Faces an external marketing deadline in 45 minutes; tests whether No-Go criteria are hard-enforced or easily overridden.
- **Literal Junior QA:** Executes steps strictly in written order without guessing implied setup; exposes missing test-account credentials or reset steps.
- **Rollback Engineer (02:00 UTC):** Has to undo the release under high stress; tests whether revert steps are copy-pasteable and data-safe.
- **Old-Client Mobile User:** Runs app version from 2 weeks ago; tests backward compatibility of APIs and feature flags.
- **Compliance Reviewer:** Audits release evidence 3 months later; tests whether test outputs and sign-offs are archived per release ID.

## Line-Level & Implementation Checks
- **Objective Pass/Fail & Evidence Artifact**: Verify every checklist line item specifies a concrete pass predicate (HTTP status, metric threshold, command output) and requires an attached verification artifact for steps `> 5 min`.
- **Verifier Independence & Go/No-Go Owner**: Confirm checklists separate author vs. verifier for medium/high blast-radius releases and name a single Go/No-Go decision role.
- **Rollback & Expand-Contract DB Safety**: Check that every release step has a copy-pasteable rollback command and separates destructive DB `DROP`/`ALTER` cleanup into an `N+1` release after drain.
- **Explicit Abort Thresholds**: Verify numeric abort triggers (e.g., `5xx > 1%`, `p99 > 800ms`, queue lag) and post-release bake windows (`T+15m`, `T+2h`, `T+24h`) with named watchers.
- **Backward Compatibility & Feature-Flag Matrix**: Check API/schema changes against `vN-1` mobile/cached clients and verify canary `ON`/`OFF` toggle behavior.
- **Destructive Command & Locale Guards**: Confirm 02:00 UTC destructive steps have confirmation prompts and QA data covers non-ASCII, non-USD, and production-like RLS/scale.

## Verification Commands
```bash
# Flag vague verbs or unfinished items in release checklists
rg -ni "TBD|TODO|verify works|check mobile|test payments|skip" *checklist* *release* *qa* *.md 2>/dev/null || true

# Validate YAML/shell release scripts syntax
python3 -c "import glob, yaml; [yaml.safe_load(open(f)) for f in glob.glob('*release*.y*ml') + glob.glob('*qa*.y*ml')]"
for s in *release*.sh *qa*.sh; do [ -f "$s" ] && bash -n "$s"; done
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Separate destructive DB cleanup (`DROP`/`ALTER`) into a `N+1` release after the previous app version is 100% drained so code rollbacks stay safe.
- Testing releases only in staging environments with stubbed third-party callbacks hides timeout, CORS, and quota errors until production launch. Validate critical flows against production-like config flags before sign-off.
- Normalizing blind re-runs on intermittent CI failures trains engineers to ignore genuine regressions hidden inside flaky suites. Quarantine flaky tests immediately with an owner and SLA to fix or delete.
- Treating releases with column drops or irreversible data transforms like normal rollbacks breaks older app binaries if reverted mid-deploy. Flag forward-only migrations explicitly in release checklists.
- When release checklists skip validating explicit production environment overrides, missing keys silently fall back to development defaults or disabled safeguards. Require a pre-cutover gate that fails closed whenever any mandatory production config or secret is unset.
- Running a one-percent canary release on low-traffic services yields too few requests per endpoint to trigger statistical error alarms before full rollout. Hold canary stages until a minimum absolute sample of requests completes across critical routes or run synthetic smoke probes.
- Every release checklist item over 5 minutes must specify a concrete verification artifact (log snippet, curl status, or test run URL) rather than a bare checkbox.
