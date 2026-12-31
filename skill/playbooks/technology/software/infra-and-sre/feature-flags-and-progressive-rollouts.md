---
id: technology/software/infra-and-sre/feature-flags-and-progressive-rollouts
pillar: technology
subdomain: software/infra-and-sre
tags: ["feature-flags", "rollouts", "kill-switch", "canary", "progressive-delivery"]
file_types: ["*.yaml", "*.yml", "*.json", "*flag*", "*rollout*", "*canary*", "*feature*"]
---
# Domain Playbook: Feature Flags & Progressive Rollouts

*Covers: Feature-flag lifecycle and stale-flag pruning, kill-switch latency and cache TTL bounds, deterministic bucketing and stickiness salts, safe-default fallbacks on flag-service outage, dependency cycles across coupled flags, ramp-gate stop criteria, exposure-event logging hygiene, and rollback parity for stateful or schema-coupled changes.*

## Map
- **Scope Boundary**: Runtime feature gating, progressive ramp mechanics, and safe rollback contracts only—does not cover build pipelines (`ci-cd-and-deployments.md`) or statistical experiment sizing/peeking (`ab-testing-and-experimentation.md`).
- **Flag Taxonomy & Ownership**: Release vs. experiment vs. operational kill-switch vs. entitlement flags, named owner, creation date, and explicit removal deadline/ticket.
- **Evaluation & Failure Semantics**: Evaluation locus (server vs. edge vs. client SDK), cache/poll TTL, safe fallback default returned when the flag service times out or fails to boot, and offline bootstrap snapshots.
- **Targeting & Bucketing**: Deterministic hash function (`hash(salt + entity_id)`), unit of randomization (user vs. org vs. request), rule ordering, and cross-flag mutual-exclusion or prerequisite contracts.
- **Ramp & Telemetry Loop**: Progressive percentage stages (`1% -> 5% -> 25% -> 100%`), automated error/latency stop-gates, exposure-event emission *at actual branch evaluation*, and rollback blast-radius checks.

## Simulate
1. **Flag-Service Outage Flips Every Guard to Unsafe True**:
   - A backend service initializes its flag client with no local bootstrap file and falls back to `true` on SDK timeout. During a brief network partition to the flag provider, half-finished billing code activates for 100% of users simultaneously.
2. **Stale Kill-Switch With Hour-Long Edge Cache**:
   - A newly rolled-out checkout path throws 500s on mobile Safari. The on-call engineer toggles the kill-switch `off`, yet CDN/SDK caches hold stale rules for 60 minutes, forcing an emergency code redeploy while orders continue failing.
3. **Un-Salted Shared Bucket Correlates Two Experiments**:
   - Two independent feature flags both evaluate `sha256(user_id) % 100 < 10` with no per-flag salt. The exact same 10% slice receives both risky changes at once, confounding incident attribution and hammering a single cohort.
4. **Irreversible State Mutation Behind a Toggleable Flag**:
   - A feature flag switches writes from a legacy column to a new JSON schema without dual-writing. Toggling the flag back off stops reading the new records, making orders created during the ramp vanish from customer views.

## Line-Level & Implementation Checks
- **Fail-Closed Safe Defaults**: Verify every `isEnabled(flag, ctx, defaultValue)` call explicitly passes the safest operational default (`false` for new risky paths, `true` only for proven legacy safeguards), and never lets a network timeout fall through to an unready branch.
- **Per-Flag Hash Salt & Correct Entity Unit**: Confirm bucketing hashes include a unique flag key/salt and hash on the right entity (`org_id` for B2B UI consistency, `user_id` for consumer flows) rather than raw sequential IDs or unsalted strings.
- **Exposure Logging at Branch Site**: Check that analytics exposure events fire *after* the code enters the gated branch—never when flags are merely prefetched at page load—to avoid polluting rollout metrics with unexposed users.
- **Bounded Propagation Latency**: Verify operational kill-switches document exact polling/streaming TTLs and client refresh cadence (typically `<= 60s` server-side), plus a tested manual override path if the control plane itself is degraded.
- **Lifecycle & Removal Gate**: Confirm temporary release flags include an owner, expiration date, and CI/lint warning once past TTL so dead branches do not accumulate and break refactors.

## Verification Commands
```bash
# Scan code and flag configs for missing fallback defaults, hardcoded true rollouts, or stale TODO expirations
rg -ni "(isEnabled|getFlag|useFlag|feature_flag)\([^,)]*\)" --glob '!node_modules' --glob '*.{ts,js,py,go}' 2>/dev/null || true
rg -ni "(TBD|TODO|permanent flag|never remove|temp_flag|rollback_todo)" *flag* *rollout* *canary* *.yaml *.yml *.json 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Unsafe default on SDK timeout** | Bare `getFlag("new_path", true)` or null-coalesce to new behavior | Provider blip silently turns on unfinished code in production |
| **Shared unsalted percentage bucket** | Multiple flags reuse `hash(id) % 100` | Same users receive stacked rollouts; regressions cannot be isolated |
| **Kill-switch masked by long cache TTL** | Flags polled hourly or cached at CDN without purge | Incident mitigation stalls while errors continue burning SLO |
| **One-way stateful flag toggle** | New branch writes new format without dual-write/backfill | Rolling back the flag hides or orphans data created during the ramp |
| **Zombie flag accumulation** | Hundreds of 100%-on flags left in codebase with no expiry | Combinatorial test explosion and accidental re-enablement bugs |
| **Prefetch exposure logging** | Exposure logged on bulk flag fetch instead of render/execution | Diluted telemetry hides real error spikes inside canary cohort |

## Edge Cases
- **Split-Brain Evaluation Across Frontend and Backend**: Frontend reads a cached flag value while backend evaluates the flipped value mid-session, sending requests to disabled endpoints or rendering dead buttons during ramp transitions.
- **Nested / Coupled Flag Precedence Loops**: Flag B assumes Flag A is already `on` for all users; turning off Flag A during an incident leaves Flag B executing against uninitialized state or throwing null-pointer exceptions.
- **Client Clock Skew Breaking Time-Scheduled Flags**: Scheduling a flag flip using client local timestamps causes users with skewed device clocks to unlock embargoed features days early or remain stuck on deprecated paths.
- **Testing Matrix Blindness**: Automated tests run exclusively with all flags defaulted `off` or all `on`, hiding crashes that occur only in the mixed production combinations present mid-rollout.

## Personas
- **SRE / On-Call Engineer**: Needs fast, reliable kill-switches with bounded propagation TTLs, clear blast-radius docs, and safe offline fallback behavior during provider outages.
- **Backend / Frontend Engineer**: Needs clean typed flag definitions, explicit defaults, removal deadlines, and decoupled stateful migrations so toggling off actually restores working behavior.
- **Product / Experiment Owner**: Needs isolated per-flag hash salts, accurate branch-site exposure events, and clear numeric stop-gates before ramping beyond early cohorts.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When feature-flag SDK calls omit an explicit fail-closed default or fall back to newly shipped code during provider timeouts, a brief control-plane outage activates unfinished paths for all traffic; always pass the proven legacy path as the default and ship an offline bootstrap snapshot.
- When multiple progressive rollouts hash raw entity IDs without a unique per-flag salt, the exact same user cohort receives stacked experiments simultaneously and confounds incident attribution; include the flag key as a hash salt and randomize at the true UX unit (e.g., `org_id` for shared workspaces).
- When operational kill-switches rely on hour-long client or CDN cache TTLs with no push invalidation, toggling a flag off during an outage fails to stop traffic in time; enforce short bounded TTLs (under 60s server-side) and test end-to-end propagation latency before launch.
- When a toggleable release flag writes incompatible records or schemas without dual-writing or read-compatibility, flipping the flag off orphans data created during the ramp; pair stateful rollouts with expand-contract compatibility and verify rollback on post-ramp records.
