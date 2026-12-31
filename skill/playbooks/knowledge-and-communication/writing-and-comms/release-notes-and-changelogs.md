---
id: knowledge-and-communication/writing-and-comms/release-notes-and-changelogs
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [release-notes, changelog, breaking-changes, migration-guide, deprecations]
file_types: ["CHANGELOG*", "*release-note*", "*release_note*", "*migration*", "*.md"]
---

# Domain Playbook: Release Notes & Changelogs

*Covers: Customer-facing release notes, semantic changelogs, breaking-change notices, deprecation timelines, step-by-step migration guides, audience segmentation (end-users vs. admins vs. API integrators), and rollback/known-issues disclosures.*

## Map
- **Scope Boundary**: Versioned change communication for shipped releases—distinct from static reference docs (`api-docs-and-readmes.md`), live outage updates (`incident-communications-and-status-pages.md`), and internal executive strategy memos (`exec-memos-and-one-pagers.md`).
- **Audience & Impact Framing**: Leading with user-visible outcomes (what changed, who is affected, whether action is required) instead of dumping raw commit titles or internal ticket IDs.
- **Breaking Changes & Migrations**: Clear separation of breaking changes, exact before/after snippets, minimum version requirements, copy-paste upgrade steps, and rollback caveats.
- **Deprecation Lifecycle**: Advance notice window, replacement path, exact end-of-life date (UTC), and opt-in transition guidance before removal.
- **Completeness & Verification**: Release date and version tag parity, known issues section, links verified against the live shipped UI/API, and plan/region availability notes.

## Simulate
1. **Breaking Change Buried Under Commit Noise**:
   - Release notes paste 40 git commit messages with an API field rename sitting at bullet 34. Integrators deploy automatically, production webhooks break, and support scrambles to explain the change.
2. **Feature Announced Before Rollout Completes**:
   - Public changelog declares a new dashboard live globally while a feature flag only enables it for 10% of workspaces or excludes one billing tier. Customers open tickets reporting the feature is "missing."
3. **Deprecation With No Replacement or Date**:
   - Changelog warns an endpoint is "deprecated soon" without naming the successor API, sunset date, or migration guide. Enterprise customers ignore the note until the endpoint shuts off abruptly.
4. **Silent Behavior Change Labeled as Bug Fix**:
   - A stricter default timeout or rate limit ships under "minor fixes." High-volume customers hit unexpected failures after upgrading because they skipped reading the minor-fix section.

## Line-Level & Implementation Checks
- **Top-of-Note Breaking-Change Callout**: Confirm breaking changes, required migrations, and security fixes appear first above new features and bug fixes, tagged with explicit `Action Required` badges.
- **Plain-Language Outcome Translation**: Verify each bullet explains *who* benefits or *what* changes in user-facing terms—not raw PR titles, internal service names, or issue codes alone.
- **Availability & Rollout Scoping**: Check every announced feature states exact edition/tier eligibility, platform coverage (web/iOS/Android/CLI), and rollout timing (general availability vs. gradual/beta).
- **Exact Deprecation Dates & Paths**: Confirm every deprecation entry includes the exact removal date (ISO/UTC), replacement endpoint or UI flow, and link to a tested migration guide.

## Verification Commands
```bash
# Scan changelogs/release notes for raw commit noise, vague deprecation dates, or TBD links
rg -ni "(deprecated soon|misc fixes|bug fixes and improvements|TBD|TODO|FIXME|merge pull request)" CHANGELOG* *release-note* *release_note* *migration* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Raw git log dump** | Unedited commit subjects pasted into notes | Customers miss critical changes inside internal noise |
| **Buried breaking changes** | Incompatible API/config shifts placed last | Integrators upgrade blindly and break production workflows |
| **Vague "misc bug fixes" line** | Behavioral or default changes bundled generically | Operators cannot correlate post-upgrade regressions to a change |
| **Missing tier/rollout qualifier** | Gated or flagged features announced as live | Excluded customers think the product is broken and flood support |
| **Date-less deprecation notice** | "Will be removed in a future version" | Teams defer migration indefinitely and get blindsided by EOL |
| **Untested upgrade snippets** | Copy-pasted migration commands omit flags | Users hit syntax errors mid-upgrade and abandon the release |

## Edge Cases
- **Multi-Version Upgrade Skipping**: Users jumping from `v2.1` directly to `v2.5` miss a one-time migration step documented only in `v2.3`; include cumulative upgrade callouts or link a version-matrix upgrade guide.
- **Irreversible Schema/Data Migration**: Once upgraded, rolling back the binary leaves the database incompatible; flag irreversible migrations explicitly at the top with a mandatory pre-upgrade backup command.
- **Security Fix Disclosure Timing**: Describing an unpatched vulnerability in excessive exploit detail inside release notes arms attackers before customers finish updating; summarize severity and fixed version cleanly until remediation windows pass.
- **Timezone & Locale Date Confusion**: Writing `03/04/2027` for a deprecation cutoff reads as March 4 in the US and April 3 elsewhere; always use unambiguous ISO-8601 (`2027-03-04 UTC`).

## Personas
- **End User / Workspace Admin**: Needs quick plain-language highlights, plan availability, and whether any settings or workflows change for their team.
- **API Integrator / Operator**: Needs breaking changes up front, exact version numbers, tested migration snippets, and rollback/security impact notes.
- **Support / Customer Success Lead**: Needs known issues, rollout timing, and links to help docs before the changelog goes live so teams can answer questions accurately.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When release notes bury breaking changes inside raw commit logs, automated updaters and busy operators miss incompatibilities until production fails; promote breaking changes and required actions to a dedicated top banner written in plain user-facing impact terms.
- When a changelog announces flagged, beta, or tier-restricted features without labeling availability, excluded customers report the feature as missing; tag every entry with its exact plan tier, platform, and rollout status.
- When deprecations omit an explicit ISO/UTC removal date and successor path, integrators defer upgrades indefinitely until sudden breakage; state the exact sunset date, replacement interface, and tested migration link in every deprecation notice.
- When behavioral or default-value changes ship under generic "bug fixes and performance improvements" lines, operators cannot diagnose post-upgrade regressions; itemize every change that alters defaults, timeouts, permissions, or output formats separately.
- When security-fix entries in public release notes publish reproduction steps or unpatched exploit details before customers finish updating, attackers gain an immediate blueprint; report severity, affected versions, and fixed version only while withholding exploit specifics until remediation windows close.
