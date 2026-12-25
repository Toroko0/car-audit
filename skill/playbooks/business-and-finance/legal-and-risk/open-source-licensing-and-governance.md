---
id: business-and-finance/legal-and-risk/open-source-licensing-and-governance
pillar: business-and-finance
subdomain: legal-and-risk
tags: [open-source, licensing, copyleft, sbom, governance]
file_types: ["LICENSE*", "NOTICE*", "package.json", "Cargo.toml", "go.mod", "requirements*.txt", "Dockerfile*", "*.spdx.json"]
---
# Domain Playbook: Open Source Licensing & Governance

*Covers: Operational audits of OSS dependency trees, license compatibility, SBOM/notice hygiene, outbound open-sourcing, and CLA/DCO setups (not formal legal advice; escalate license compatibility, patent grants, and enforcement risks to IP counsel).*

## Map
1. **Dependency & Transitive Tree Inventory**: Scan direct *and* transitive dependencies (npm, PyPI, Cargo, Go, Docker base images, system packages) — never inspect `package.json` top-level only.
2. **Distribution & Execution Context**: Distinguish internal SaaS backend vs. distributed client binaries/SDKs/on-prem appliances/Docker containers (note `AGPL` triggers on network interaction, while `GPL/LGPL` triggers on distribution/linking).
3. **License Classification Matrix**: Group packages into Permissive (`MIT`, `Apache-2.0`, `BSD`), Weak Copyleft (`LGPL`, `MPL-2.0`), Strong/Network Copyleft (`GPL`, `AGPL`), Source-Available (`BSL`, `SSPL`, `Elastic`), and **No-License / All-Rights-Reserved**.
4. **Outbound Repo Governance**: For projects you publish, check root `LICENSE`, `NOTICE`, attribution headers, and contributor `DCO`/`CLA` workflow.

## Simulate
1. **Transitive Copyleft & Unlicensed Scan**: Run SBOM/license scanner across lockfiles and container layers:
   - Flag any `GPL`/`AGPL` package bundled into proprietary commercial client binaries or SaaS appliances, and flag any `"UNLICENSED"` / missing-license GitHub snippet pasted into core code (missing license legally means *all rights reserved*, not public domain!).
2. **Dual-License / Source-Available Trap Check**: Inspect recent dependency upgrades for mid-stream license switches (e.g., `MIT/Apache-2.0` switching to `BSL` / `SSPL` in newer major versions) that prohibit managed cloud hosting or commercial redistribution.
3. **M&A / Enterprise Procurement Diligence Simulation**: Simulate an acquirer or enterprise buyer running automated `FOSSA`/`Black Duck` scan on your repo; verify `THIRD-PARTY-NOTICES` / attribution files exist for all distributed `Apache-2.0`/`MIT`/`BSD` components.
4. **Inbound Contribution Chain Check**: For a public OSS repo accepting external PRs that later backs a commercial enterprise edition, verify `CLA` or `DCO` was signed *before* merging non-trivial code — retrofitting 200 contributors later is nearly impossible.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "No License" = Free to Use | Pasting unlicensed repo/snippet into prod | Default copyright applies; zero permission to copy or ship |
| Transitive GPL in Binary/SDK | Direct dep is MIT; 4th-level dep is GPLv3 | Contaminates distributed binary; fails M&A code diligence |
| AGPL Blindness on SaaS | "We don't distribute binaries, just SaaS" | AGPL triggers source disclosure on network SaaS usage |
| Missing Attribution Notices | Shipping Apache-2.0/MIT SDKs with no notices | Violates license conditions; easy compliance defect in audits |
| Silent Major-Version Relicensing | Auto-upgrading dep that switched MIT -> BSL | Commercial hosting suddenly violates upstream vendor license |
| Mixing Incompatible Repo Licenses | Merging GPL code into Apache-2.0 repo without care | Creates un-distributable license conflict across contributors |

## Edge Cases
- **AI-Generated Code Snippet Provenance**: Pasting large verbatim code blocks emitted by models without provenance checks can introduce unattributed copyleft code; run license/similarity hygiene checks on core modules.
- **Docker Base Image OS Packages**: Even if app code is 100% MIT, shipping a distributed on-prem container image based on `Debian/Ubuntu` includes `GPL` userland tools unless compliance source-offer artifacts are managed.
- **Dual-Licensing Commercial Confusion**: Offering "Dual GPLv3 + Commercial" requires strict CLA ownership over 100% of merged external commits, otherwise individual contributors retain veto over commercial relicensing.
- **Patent Retaliation Clauses**: `Apache-2.0` and `GPLv3` include explicit patent termination triggers; flag patent-sensitive commercial products for IP counsel review.

## Personas
- **M&A Technical Diligence Auditor**: Runs automated SBOM scan and blocks closing over 2 undocumented `AGPL` or `UNLICENSED` dependencies.
- **Move-Fast Developer**: Runs `npm install` or copies a helper function from an unlicensed personal GitHub gist straight into core product.
- **Open-Core Maintainer**: Discovers 40 external contributors merged patches without CLA before launching commercial cloud tier.
- **IP Licensing Counsel**: Evaluates linking boundaries (`LGPL` dynamic vs. static), `AGPL` network boundaries, and patent clauses.

## Line-Level & Implementation Checks
- **Transitive Copyleft & Unlicensed Scan**: Inspect lockfiles (`package-lock.json`, `Cargo.lock`, `go.sum`) and SBOMs for `GPL`, `AGPL`, `SSPL`, `BSL`, or `UNLICENSED` / `NOASSERTION` dependencies in distributed binaries or SaaS appliances.
- **Root `LICENSE` & `NOTICE` Hygiene**: Verify every published repo has a standard root `LICENSE` file matching `package.json`/`Cargo.toml` metadata and a `THIRD-PARTY-NOTICES` file for distributed `Apache-2.0`/`MIT`/`BSD` code.
- **Major-Version Relicensing Diff**: Check recent dependency bumps for upstream license switches (e.g., `MIT`/`Apache-2.0` -> `BSL`/`SSPL`).
- **Docker Base Image Package Audit**: Inspect `Dockerfile` `FROM` base images and `apt`/`apk` installs for copyleft userland binaries shipped in on-prem containers.
- **CLA/DCO Enforcement on External PRs**: Verify `.github/` workflows or `DCO` check configs require `Signed-off-by:` or CLA signature before merging external contributions.
- **Copyright Header & Provenance Check**: Scan core modules for pasted third-party copyright headers or missing attribution comments.

## Verification Commands
```bash
# Check package.json / Cargo.toml / go.mod for missing or copyleft/non-standard license declarations
rg -n "\"license\"|license\s*=" --glob "{package.json,Cargo.toml,pyproject.toml}" . 2>/dev/null || true

# Scan source files for embedded third-party copyright headers, GPL/AGPL references, or UNLICENSED markers
rg -ni "SPDX-License-Identifier|GPL|AGPL|SSPL|UNLICENSED|All rights reserved" --glob "*.{ts,tsx,js,py,go,rs,md}" . 2>/dev/null || true

# Generate a quick license summary of installed npm dependencies (if node_modules exists)
npx --yes license-checker --summary 2>/dev/null || python3 -c "import json, glob; [print(f, json.load(open(f)).get('license')) for f in glob.glob('**/package.json', recursive=True) if 'node_modules' not in f]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Proprietary Binary Shipping Strong Copyleft Dependencies**: When a commercial product links or bundles GPL/AGPL dependencies into proprietary binaries without license-gate checks in CI, distribution triggers source-disclosure obligations; run automated SBOM license policy checks on every build.
- **Open Source Notice Files Omitted From Redistributed Docker Images**: Generating attribution NOTICE files only for application source code while overlooking base OS packages inside redistributed container images violates permissive license redistribution obligations. Produce a complete SBOM covering every container layer and bundle consolidated attribution notices inside release artifacts.
- **Proprietary Product Bundling Copyleft Dependencies**: Linking or bundling AGPL-3.0 or GPL-3.0 dependencies into proprietary software without compliance triggers copyleft source-disclosure obligations. Run automated license scanning in CI and isolate or replace incompatible copyleft packages.
- **AGPL Network-Use Trigger in Hosted SaaS Backends**: Assuming copyleft obligations only apply to distributed binaries overlooks AGPL network-interaction clauses that trigger source-disclosure duties for modified server-side software accessed remotely. Run automated license scanning across both direct and transitive dependencies before production deployment.
- **OSS License SPDX Expression Dual License Ambiguity**: When declaring open source package license metadata, using comma-separated strings instead of valid SPDX expressions creates automated compliance scanner ambiguity; validate all package metadata against standard SPDX license expression syntax.
- Allowing automated license scanners to reject or accept dual-licensed packages blindly misses election requirements between commercial and copyleft options. Record the chosen license explicitly inside dependency metadata and escalate ambiguous dual-license expressions to legal review.
- Redistributing modified permissive open-source libraries without preserving the original copyright and LICENSE notice file violates attribution conditions even under MIT or Apache terms; bundle upstream license notices inside every distribution package.
- Pasting non-trivial helper blocks directly from online forums or repositories without verifying their license headers exposes commercial codebases to copyright infringement claims. Require explicit license checks on copied third-party snippets and preserve mandatory attribution notices in a centralized third-party notices file.
- Checking only direct dependency licenses overlooks transitive strong-copyleft packages that conflict with proprietary distribution terms. Run automated license scanning across the full resolved dependency graph in CI.
- State dual-licensing options and commercial relicensing boundaries transparently inside README and CONTRIBUTING files before accepting external patches. Ambiguous license shifts spark severe community forks and reputational loss.
- Require an explicit Developer Certificate of Origin sign-off or lightweight Contributor License Agreement on external pull requests before merging into commercially dual-licensed repositories. Missing provenance records stall future enterprise deals or license updates.
- When shipping bundled client apps without generating an updated third-party notices file, even permissive licenses can fall out of compliance; automate notice bundle generation inside the release build.
- Generate and ship an accurate THIRD_PARTY_NOTICES file bundling required attribution texts for every redistributed open-source dependency on each release. Missing license notices violate even permissive MIT and Apache distribution terms.
- Bundling permissive Apache or BSD dependencies inside compiled binaries without generating a THIRD_PARTY_NOTICES file skips mandatory attribution clauses. Automate license notice generation during release packaging.
- Publishing binaries or container distributions incorporating permissive Apache-2.0 or BSD dependencies without shipping aggregated LICENSE and NOTICE attribution files violates redistribution terms silently. Automate notice generation during release builds and verify bundled files before tagging.
- Generating software bills of materials solely from application lockfiles misses OS-level libraries and system binaries baked into container base images. Scan final built container images alongside source lockfiles to capture complete transitive licensing and notice obligations.
- When automated dependency upgrades pull in a relicensed transitive package, proprietary artifacts can inadvertently inherit copyleft obligations; run SPDX license checks in CI on every lockfile change.
- Auditing licenses only on direct top-level packages misses transitive sub-dependencies licensed under strong copyleft terms that impose source-disclosure obligations. Run automated SBOM and full-tree license scanning in continuous integration and block disallowed licenses prior to release.
- Auditing only top-level package licenses misses copyleft obligations introduced by transitive dependencies in lockfiles; run automated SBOM license scanning against the full resolved dependency tree before shipping proprietary artifacts.
- Copying third-party source folders directly into internal repos strips package metadata so vulnerability scanners stop flagging known CVEs. Track vendored origin versions explicitly in a dependency register.

- Flag any modified AGPL-3.0 component exposed to remote users over a network; unlike standard GPL, Section 13 requires prominently offering the Corresponding Source free of charge to remote network users even without binary distribution.
- When automated SBOM generators hit default maximum depth or node-count caps on large dependency trees, deep transitive packages are silently omitted from license audits. Set explicit failure gates on truncation warnings and generate per-service bills of materials.
- Copying small utility modules into a repository without preserving original license headers lets automated scanners treat them as proprietary defaults and omit them from outbound notices. Retain original SPDX identifiers in every vendored file and track provenance in a central manifest.
- Standard dependency scanners focus on source libraries and silently ignore bundled font and icon assets. Add static media and font directories to the automated license allowlist before shipping releases.
- Configuring automated bill-of-materials scans with a shallow traversal depth cap ignores copyleft licenses hidden inside fifth- or sixth-level transitive packages until enterprise due diligence flags them. Run full-depth lockfile resolution including optional runtime dependencies before every major release.
