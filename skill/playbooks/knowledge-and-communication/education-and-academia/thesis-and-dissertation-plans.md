---
id: knowledge-and-communication/education-and-academia/thesis-and-dissertation-plans
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [thesis, dissertation, phd, research-plan, milestones]
file_types: ["*.tex", "*.bib"]
---
# Domain Playbook: Thesis and Dissertation Plans
*Covers: Master's theses, PhD dissertation prospectuses, qualifying timelines, committee sign-off plans, and chapter execution schedules.*

## Map
- **Research Question & Contribution Claim**: Verify 1-3 crisp, falsifiable research questions and an explicit statement of what counts as a valid result (including null/negative outcomes).
- **Chapter Architecture & Independence**: Map each chapter/paper (`Ch1 Intro/Lit -> Ch2..4 Studies -> Ch5 Synthesis`) with clear dependency links and publishable/defensible boundaries.
- **External Gate & Dependency Graph**: Inventory IRB/ethics approval, equipment/compute queue, fieldwork access, co-author sign-offs, and graduate school formatting/defense filing deadlines.
- **Advisor & Committee Cadence**: Define review SLA (`>= 2-3 weeks` per chapter draft), committee checkpoint dates, and conflict-resolution path if advisor/committee diverge.
- **Scope Cut & Contingency Plan**: Pre-define a "Minimum Viable Dissertation" if Study 3 fails to recruit, hardware breaks, or funding ends early.

## Simulate
1. **Critical Path & Buffer Math**: Work backward from the hard Graduate School Submission Deadline (`T_final`):
   - Subtract `-2 weeks` formatting/upload, `-2 weeks` post-defense revisions, `-3 weeks` committee reading window before defense, `-4 weeks` advisor final full-draft review = `11 weeks` (`~2.75 months`) of pure review/admin runway *after* drafting ends.
   - Flag any schedule placing "finish analysis" within `< 10 weeks` of graduation.
2. **Real Productive Writing Hours**: Audit weekly research vs. teaching/RA duties (`40h - 20h TA/RA - 5h admin = 15h thesis/week`). At `~150-250 polished words/hour` (including citations/figures), a `25,000-word` thesis requires `100-165` dedicated drafting hours (`7-11 weeks` full-focus, not `2 weeks`).
3. **30% Slip & Data-Collection Delay Stress**: Simulate IRB taking `+6 weeks` or recruitment yielding `50%` expected rate. Verify critical path has parallelizable tasks (writing lit review/methods while awaiting IRB) rather than idle blocking.
4. **Committee Divergence Simulation**: Check whether Committee Member A (methods purist) and Advisor (applied focus) have signed off on the *same* prospectus analysis plan before data collection starts.
5. **Null-Result Resilience Check**: Ask: "If Hypothesis 1 shows `p = 0.42` or null effect, is the chapter still defensible?" Require pre-registered power check or mechanistic diagnostic value.

## Line-Level & Implementation Checks
- **Backward Runway & Gate Arithmetic**: Verify `T_final` (Grad School deposit) precedes "finish drafting" by at least `11 weeks` (`-2w` formatting, `-2w` post-defense edits, `-3w` committee reading, `-4w` advisor review).
- **Weekly Writing-Hour Realism**: Check that planned thesis hours subtract TA/RA/admin duties (`<= 15-20h/wk`) and budget `150-250 polished words/hr` for drafting + citations + figures.
- **Chapter Null-Result & MVD Fallback**: Confirm each empirical chapter states how a null/negative outcome remains defensible and defines a Minimum Viable Dissertation (MVD) scope cut.
- **Citation, Equation & Figure Hygiene**: Check `.tex`/`.bib` for unresolved `\cite{}`/`\ref{}` keys, inconsistent notation across chapters, and missing `n=` or uncertainty definitions in figure captions.
- **Three-Paper Synthesis & Attribution**: For article-style dissertations, verify an explicit co-author contribution statement per chapter and a unifying Intro/Synthesis chapter.
- **Replication Package Lockfile**: Confirm code/data plans specify a pinned environment file (`requirements.txt`, `environment.yml`, or `renv.lock`) and archival repository (OSF/Zenodo).

## Verification Commands
```bash
# 1. Build thesis LaTeX and catch undefined citations, labels, or overfull boxes
latexmk -pdf -interaction=nonstopmode thesis.tex && rg -n "Citation.*undefined|Reference.*undefined|\?\?" thesis.log 2>/dev/null || true

# 2. Check backward milestone runway (>= 77 days between draft-complete and final deposit)
python3 -c "from datetime import date; draft=date(2026,2,15); deposit=date(2026,5,10); days=(deposit-draft).days; print('Runway days:', days); assert days>=77, 'Insufficient review/defense runway'"

# 3. Scan chapter drafts for unresolved placeholders and broken figure paths
rg -n -i "TODO 2>/dev/null |TBD|FIXME|XXX|\?\?" chapters/*.tex *.md || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Backwards-Missing Deadline | Plan ends at "write Ch 4 in May, graduate May" | Misses mandatory 3-week committee reading & grad school filing gates |
| Serial IRB / Data Bottleneck | Waits for IRB approval before drafting lit review/instruments | Wastes 2-3 months of calendar runway doing nothing |
| Endless Literature Rabbit Hole | Reads 300 papers for 9 months without writing 1 page | Analysis paralysis; zero testable draft until panic sets in |
| Unaligned Committee Scope | Member introduces brand-new study demand at defense | Forces unexpected extra semester of data collection |
| Single-Point Data Fragility | Entire thesis hinges on 1 partner org or fragile dataset | Partner pulls out; no MVD fallback exists |
| Overstuffed "Magnum Opus" | Plans 5 studies for a 2-year degree | Burns out mid-way; leaves ABD (All But Dissertation) |

## Edge Cases
- **Advisor Sabbatical / Departure**: Primary advisor goes on leave or changes institutions mid-dissertation without documented co-chair continuity.
- **Three-Paper Stapler Format vs. Monograph**: Co-authored published papers lack a unifying theoretical synthesis chapter or explicit author-contribution statement required by university rules.
- **Software/Data Archival & Reproducibility**: Code runs only on lab workstation without environment lockfile; defense committee or journal asks for replication package months later.
- **Funding Cliff / Visa Expiry**: Stipend or visa expires at Month 48; schedule lacks an earlier defense gate at Month 44 to absorb revisions.

## Personas
- **Skeptical External Examiner**: Reads the thesis cold looking for weak causal claims, underpowered samples, and overclaimed novelty.
- **Overbooked Advisor**: Needs clean 2-page milestone briefs and concrete questions; takes 3+ weeks to return long drafts.
- **Graduate School Compliance Clerk**: Rejects final submission over margin rules, IRB letter dates, or missing committee signature forms.
- **Exhausted ABD Candidate (Year 5)**: Needs a ruthless minimum-viable scope cut to ship and graduate rather than chase perfection.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Doctoral Dissertation Un-Segmented Schedule Slippage**: Structuring doctoral dissertation writing without monthly chapter submission deadlines leads to multi-year graduation delays. Break dissertation writing into monthly sub-chapter milestone deliverables with advisor sign-offs.
- **Dissertation Scope Creep Without Committee Sign-Off**: Adding new experimental aims to a thesis mid-stream without formal committee approval extends time-to-degree indefinitely. Lock a written dissertation prospectus with explicit completion criteria signed off by the full committee.
- **Dissertation Proposal Coupling Aim Two to Aim One Success**: When a multi-year thesis plan makes Aim 2 entirely dependent on a risky positive result in Aim 1 without an independent fallback dataset or hypothesis, an early null result stalls graduation; design decoupled aims with explicit contingency paths.
- Keeping dissertation citations solely inside a cloud-synced reference manager exposes final formatting to sync corruption or account lockouts. Export dated BibTeX or RIS snapshots into the manuscript repo regularly.
- Delivering complete dissertation drafts to committee members just days ahead of defense leaves zero buffer for requested edits or supplemental runs. Distribute drafts three to four weeks before defense dates.
- Distill crowded thesis tables into simplified single-highlight charts on defense slides while keeping full numerical matrices inside backup appendix slides. Tiny 10-point tables lose committee focus during live talks.
- Rehearsing dissertation defense slides only silently in your head underestimates spoken pacing and leaves key results rushed past the time limit; run one full spoken timed dress rehearsal with Q&A practice a week prior.
- Preparing overly dense defense decks forces presenters to rush past core findings and cuts short committee Q&A feedback. Target one crisp slide per minute and move deep derivations into backup appendix slides.
- Draft background, literature review, and methodology chapters iteratively alongside data collection rather than postponing all prose until final results arrive. Leaving writing to the end compresses revision cycles and hides structural argument gaps too late.
- Agree upfront on realistic chapter-review turnaround windows with thesis advisors and build buffer weeks before binding committee defense dates. Assuming overnight feedback compresses revision cycles into last-minute all-nighters.
- Pasting quotes or paraphrased statistics into draft chapters without recording exact BibTeX keys and page numbers forces frantic re-reading of hundreds of PDFs before submission. Record citation keys and exact page references at note-capture time inside a reference manager.
- Treating a dissertation as one distant submission date lets endless literature reading push actual drafting into the final panicked months without advisor feedback windows. Plan backwards from defense date with fixed chapter draft milestones leaving multi-week advisor review buffers.
- Scheduling graduate data collection immediately after proposal defense without building in multi-week ethics or IRB approval buffers stalls research milestones and delays graduation deadlines. Insert explicit review lead time before recruiting participants.
- Expanding research questions mid-thesis without locking a written scope freeze with your advisor pushes defense timelines out by semesters; cap core chapters early and park side explorations into a future-work section.
- Keep active thesis manuscripts, figures, and bibliography files inside version-controlled cloud storage with daily automated backups. Storing a multi-year dissertation solely on one laptop risks devastating loss near defense.
- Delaying advisor review until complete polished chapters are written invites late structural rewrites across months of work. Share rough structural outlines and key figures early before drafting full prose.
- Exporting a final thesis manuscript with default viewer settings that omit embedded fonts causes mathematical symbols and non-Latin citations to render as blank boxes in university repositories. Enable full font embedding and run a preflight archival validation check before submission.
- Mandatory university open-repository archiving combined with an undisclosed patent-pending chapter causes premature public disclosure that forfeits filing eligibility. Request written embargo approval from both the graduate office and technology transfer team before final submission.
- Setting a short default institutional repository embargo can publish full dissertation text online before a peer-reviewed journal finishes reviewing a derived article, jeopardizing prior-publication rules. Align the archival embargo window with realistic journal turnaround timelines and review extension deadlines at least 60 days before expiry.
- Relying on memory after verbal thesis advising sessions allows advisors and candidates to recall different scope decisions months later. Send a brief written decision summary within 24 hours capturing agreed changes, excluded tasks, and the next milestone date.
- Drafting thesis chapters on default paper sizes when the university repository mandates A4 or wider binding gutters causes pagination overflow and late deposit rejection. Lock exact page size, binding margins, and citation format before finalizing chapter layouts.
- Planning participant recruitment strictly to the bare minimum sample size ignores expected dropout and invalid responses, pushing final data below the statistical power threshold needed to support conclusions. Inflate initial recruitment targets to buffer anticipated attrition and verify achieved sample power before closing collection.
- Submitting a final manuscript without verifying institutional margin, landscape table, and embedded-font thresholds triggers last-day format rejections that risk missing graduation cutoffs. Run a trial deposit check through the official graduate formatting tool at least fourteen days before the final deadline.
- Exporting a final thesis document with default word-processor image compression downsamples charts and micrographs below print thresholds and blurs axis labels. Disable automatic image compression and verify vector formats or at least 300 DPI raster assets before final submission.
- Switching reference managers during the final formatting week silently drops page numbers, DOIs, or inline keys across merged chapters. Freeze one reference tool and export style before drafting chapter two, and test full PDF compilation weekly.
- When students export final manuscripts directly from default document settings, hidden comments, tracked edits, and author metadata remain embedded inside the submitted file. Run a clean metadata scrub and visually inspect the exported archival document before depositing it in the institutional repository.
- Submitting a finalized dissertation on the university's final calendar day leaves zero buffer for mandatory accessibility, margin, or citation-style corrections, deferring graduation by a full semester. Schedule a mock repository compliance check two weeks before the hard deposit cutoff.
