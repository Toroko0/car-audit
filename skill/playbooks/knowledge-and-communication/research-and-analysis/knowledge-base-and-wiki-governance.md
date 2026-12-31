---
id: knowledge-and-communication/research-and-analysis/knowledge-base-and-wiki-governance
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [knowledge-base, wiki, governance, archiving, searchability]
file_types: ["*.md", "*.mdx", "*wiki*", "*kb*", "*handbook*", "*glossary*"]
---

# Domain Playbook: Knowledge Base & Wiki Governance

*Covers: Internal wikis, team handbooks, canonical source-of-truth hierarchies, sunset/archive lifecycles, page ownership and review cadences, taxonomy and search hygiene, duplicate-page prevention, stale-link audits, and onboarding findability.*

## Map
- **Scope Boundary**: Organization-wide shared knowledge bases and wiki lifecycle governance—distinct from personal note vaults (`pkm-and-second-brains.md`), developer API references (`api-docs-and-readmes.md`), and step-by-step operational procedures (`sops-and-approval-chains.md`).
- **Source-of-Truth Hierarchy**: One canonical home per policy or decision; clear separation between active policies, in-flight drafts, and historical archives.
- **Ownership & Review Cadence**: Named page owner (role + backup), last-verified date, next-review trigger, and automated staleness reminders before rules silently expire.
- **Archive & Search Hygiene**: Sunset tagging, archival space isolation so obsolete drafts stop outranking live pages, redirect stubs for moved docs, and consistent naming/synonym conventions.
- **Permissions & Portability**: Read/write access scoping for sensitive handbooks, vendor-neutral Markdown backups, and relative internal links that survive platform migrations.

## Simulate
1. **Stale Draft Outranks Live Policy**:
   - An older project brief titled "Travel Policy v2" stays in the main workspace alongside the approved policy. Internal search returns the old draft first, so employees follow outdated reimbursement limits.
2. **Orphaned Critical Page After Role Change**:
   - The sole author of an onboarding guide changes teams and their personal page reference loses ownership. Links rot, instructions break after tooling changes, and no one receives review alerts.
3. **Duplicated Truth Across Three Tools**:
   - A product spec lives simultaneously in a wiki page, a shared doc, and a slide deck. Each team edits a different copy, creating conflicting commitments during quarterly planning.
4. **Over-Nested Taxonomy Nobody Browses**:
   - Seven-level folder hierarchies hide runbooks under acronyms only long-tenured staff know. New hires rely on Slack DMs to find answers, defeating the wiki's self-service purpose.

## Line-Level & Implementation Checks
- **Active vs. Archive Separation**: Verify every closed project brief, superseded policy, and draft RFC sits in a clearly labeled archive space excluded from default live search ranking.
- **Ownership & Review Metadata**: Confirm every evergreen policy page carries an explicit owning role (not just an individual name), last-verified date, and review interval.
- **Single Canonical Link Rule**: Check for copy-pasted policy excerpts across spaces; replace duplicates with links pointing to the single canonical page.
- **Navigation & Acronym Glossary**: Audit top-level navigation depth (`<= 3` clicks to core guides) and verify domain acronyms or synonym keywords appear in page titles or summaries for search recall.

## Verification Commands
```bash
# Scan wiki/handbook markdown for stale drafts, missing owners, or TBD placeholders
rg -ni "(TODO|TBD|DRAFT|deprecated|superseded|last updated:\s*20[12][0-3])" *wiki* *kb* *handbook* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unarchived historical specs** | Closed drafts live beside active policies | Search surfaces obsolete rules above the current approved page |
| **Individual-only page ownership** | Owner listed as a single departing user | Review alerts bounce and critical docs silently rot |
| **Forked duplicate policy pages** | Same rule pasted into multiple team spaces | Teams update different copies and act on contradictory guidance |
| **Missing last-verified date** | Undated evergreen wiki pages | Readers cannot tell whether instructions are current or abandoned |
| **Deleted pages without redirects** | URLs removed during wiki reorgs | Bookmarks and onboarding checklists break with dead 404s |
| **Jargon-only page titles** | Titles use internal codenames or acronyms | New hires and cross-functional peers fail to find the page via search |

## Edge Cases
- **AI/RAG Search Ingesting Archived Pages**: Enterprise search or RAG assistants index archive spaces alongside live docs, quoting deprecated policies with high confidence; exclude archive labels by default or filter strictly on `status: active` metadata.
- **Broken External Embeds After SSO/Vendor Rotation**: Embedded diagrams, iframes, or spreadsheets locked behind expired permissions appear blank inside otherwise public-to-company handbook pages; store lightweight exports inline or verify viewer-group permissions quarterly.
- **Seasonal Policy Amnesia**: Annual guides (tax filing, open enrollment, performance calibration) look stale 11 months a year and get prematurely archived; tag recurring docs with their annual refresh month instead of a blind 90-day staleness rule.
- **Mass-Archive Without Stakeholder Notice**: Bulk-archiving pages with low pageviews accidentally hides rarely used but high-severity legal, compliance, or emergency recovery references; exempt critical risk classes from automated view-count pruning.

## Personas
- **Knowledge / Ops Lead**: Maintains taxonomy, archive hygiene, canonical page links, and quarterly staleness reviews across spaces.
- **New Hire / Cross-Functional Reader**: Needs unambiguous search results, plain-language titles, glossary definitions, and clear confidence markers on whether a page is current.
- **Subject-Matter Owner**: Keeps assigned policies verified on schedule, labels superseded pages clearly, and replaces duplicates with canonical links.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When historical project specs remain unarchived beside live policies, workspace search surfaces outdated rules first; move closed initiatives into a labeled archive space on project wrap-up and exclude archives from default search results.
- When policy pages assign ownership to a single individual rather than a team role, departures silently orphan review reminders; bind every canonical page to a rotating role alias and backup maintainer.
- When teams copy-paste policy paragraphs into local project docs instead of linking to the canonical page, updates fork silently and produce contradictory compliance guidance; maintain one canonical source and embed links everywhere else.
- When wiki reorganizations delete or rename pages without leaving redirect stubs or updating inbound links, onboarding checklists and external bookmarks rot immediately; keep redirect mappings and run an automated broken-link audit after every restructure.
- When wiki pages rely on unexported third-party embeds or permission-gated screenshots, SSO or seat changes render blank frames for readers who still have full handbook access; replace volatile embeds with inline diagrams or exported assets reviewed during quarterly audits.
- When automated wiki search boosts legacy pages containing retired acronyms without synonym metadata, new hires miss renamed services completely; maintain a compact alias and former-name block in each canonical page header so old and new terms resolve identically.
