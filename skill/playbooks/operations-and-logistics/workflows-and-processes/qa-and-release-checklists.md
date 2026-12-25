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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Separate destructive DB cleanup (`DROP`/`ALTER`) into a `N+1` release after the previous app version is 100% drained so code rollbacks stay safe.
- Every release checklist item over 5 minutes must specify a concrete verification artifact (log snippet, curl status, or test run URL) rather than a bare checkbox.
- **Skipping Release Smoke Checks During Urgent Hotfixes**: Bypassing basic smoke tests and rollback verification during urgent hotfixes frequently triggers secondary production regressions. Enforce a streamlined 5-minute mandatory hotfix checklist even under incident pressure.
- **Release QA Checklist Skipping Mobile Viewport Checks**: When a release checklist verifies critical flows only on wide desktop browsers without testing small mobile viewports and touch targets, sticky headers or modals block mobile checkout; require at least one 375px viewport smoke pass per release.
- Normalizing blind re-runs on intermittent CI failures trains engineers to ignore genuine regressions hidden inside flaky suites. Quarantine flaky tests immediately with an owner and SLA to fix or delete.
- Scattering pre-release verification steps across old chat threads or personal notes ensures critical sanity checks are skipped during hurried hotfixes. Store one version-controlled release checklist directly inside the repository pull-request or release template so execution stays auditable.
- Embed critical pre-release verification items directly into pull-request templates or automated CI gates rather than static wiki pages. Separate documents go stale silently as teams forget to open them under launch pressure.
- Include at least one real small-screen mobile viewport pass checking navigation menus, sticky footers, and form inputs inside every web release checklist. Desktop-only sign-off misses clipped modals and overlapping cookie banners affecting mobile users.
- Signing off QA in staging environments whose active feature flags differ from production lets disabled code paths ship untested or break live callers immediately upon rollout. Export and diff active flag configurations between staging and production before releasing.
- Verify the exact rollback command or previous stable container tag exists and remains compatible with current schema before approving production deploys. Untested rollback plans fail immediately during high-pressure incidents.
- Signing off UI changes on empty staging accounts with short sample strings misses slow queries, truncation, and wrapping on real customer scale. Seed sanitized edge-length records in staging.
- Approving releases solely off local laptop sanity checks misses strict firewall rules, HTTPS cookies, minified bundle bugs, and missing environment variables present only in production-like setups. Run final pre-release smoke tests against an isolated staging environment mirroring production flags and TLS.
- Checking off a rollback-plan checkbox without confirming backward-compatible database schemas leaves teams stuck during failed deploys; test the exact rollback command against staging before approving production promotion.
- Trigger one synthetic test error inside staging before major releases to confirm logs, stack traces, and paging alerts route to the right team channel. Broken alerting pipelines leave real production incidents completely silent.
- Treating releases with column drops or irreversible data transforms like normal rollbacks breaks older app binaries if reverted mid-deploy. Flag forward-only migrations explicitly in release checklists.
- Marking a release complete as soon as deployment pipelines turn green skips verifying live user paths against real production configuration; add a five-minute post-deploy smoke test covering login, primary write, and billing hooks.
- Testing releases only in staging environments with stubbed third-party callbacks hides timeout, CORS, and quota errors until production launch. Validate critical flows against production-like config flags before sign-off.
- Verifying checkout, receipts, and forms solely under default English locale settings misses expanded translated strings, reversed date ordering, and local tax-line formatting in other markets. Add at least one non-default locale pass covering decimal separators and text overflow before sign-off.
- Deploying new application assets while edge caches retain stale references causes partial UI breakage and failed API calls during the expiry window. Add an explicit post-deploy cache purge step and verify versioned asset hashes before signing off release completion.
- Rolling back an application binary while an external feature flag remains enabled exposes newly written schema assumptions to older code paths, compounding production errors during incident recovery. Pair every release checklist with a coupled flag-revert step that runs before binary rollback completes.
- Bloated pre-release checklists packed with dozens of repetitive manual verification steps induce fatigue and routine checkbox skimming right before deployment windows close. Prune checklists to critical irreversible risks and automate repeatable assertions inside continuous integration gates.
- When release checklists skip validating explicit production environment overrides, missing keys silently fall back to development defaults or disabled safeguards. Require a pre-cutover gate that fails closed whenever any mandatory production config or secret is unset.
- Listing go-live and freeze times in ambiguous local time causes midnight date rollovers and mismatched handoffs across distributed release teams. Pin every checklist gate, smoke window, and rollback deadline to explicit ISO UTC timestamps before release approval.
- Signing off a rollout immediately after low-traffic deployment hides slow latency cliffs and quota exhaustion that appear only during daily peak volume. Require an explicit post-release watch window covering peak load with numeric error-rate and latency rollback thresholds.
- When newly deployed feature flags omit an explicit production default and fall back to enabled, unfinished code paths activate immediately for all users on deploy. Require every new flag to default to off in production manifests and block release sign-off until staged rollout steps are recorded.
- When a hotfix bypasses normal release gates during an incident without recording the exception owner and rollback trigger, post-incident audits lose visibility into unverified code running in production. Log a timestamped exception entry and schedule a follow-up verification immediately after recovery.
- When a new feature ships behind a disabled default flag, release smoke tests run cleanly against the old path and sign off code paths that have never executed in production. Include at least one targeted smoke check with the flag enabled for internal test accounts before approving rollout.
- Running a one-percent canary release on low-traffic services yields too few requests per endpoint to trigger statistical error alarms before full rollout. Hold canary stages until a minimum absolute sample of requests completes across critical routes or run synthetic smoke probes.
